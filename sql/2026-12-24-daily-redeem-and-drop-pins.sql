-- Privé Drops, 24 Dec 2026:
-- 1. One deal per phone number per restaurant PER DAY (Mauritius time). Tomorrow the same number can redeem
--    the same restaurant's deal again.
-- 2. One fixed drop PIN per restaurant (drop_partners.pin), separate from the app's per-offer PINs.
--    Seeded with each restaurant's current offer PIN; Cyclone keeps one of its three (0443).
-- Function signatures are unchanged, so the deployed site keeps working before and after its redeploy.

begin;

-- ---------- 1. Per-day redemptions ----------
alter table public.drop_redemptions add column if not exists redeem_day date;
update public.drop_redemptions set redeem_day = (redeemed_at at time zone 'Indian/Mauritius')::date where redeem_day is null;
alter table public.drop_redemptions alter column redeem_day set default ((now() at time zone 'Indian/Mauritius')::date);
alter table public.drop_redemptions alter column redeem_day set not null;
alter table public.drop_redemptions drop constraint if exists drop_redemptions_member_id_restaurant_id_key;
alter table public.drop_redemptions drop constraint if exists drop_redemptions_member_restaurant_day_key;
alter table public.drop_redemptions add constraint drop_redemptions_member_restaurant_day_key unique (member_id, restaurant_id, redeem_day);

-- Today in Mauritius.
create or replace function public.drop_today() returns date
language sql stable set search_path = public, pg_temp as $$
  select (now() at time zone 'Indian/Mauritius')::date;
$$;

-- ---------- 2. Fixed drop PIN per restaurant ----------
alter table public.drop_partners add column if not exists pin text;
alter table public.drop_partners drop constraint if exists drop_partners_pin_format;
alter table public.drop_partners add constraint drop_partners_pin_format check (pin is null or pin ~ '^\d{4,6}$');

update public.drop_partners set pin = '0443' where restaurant_id = '2a77dd5b-e7c7-490c-a434-0262dda5f4cd'; -- Cyclone (one of its 3)
update public.drop_partners set pin = '5620' where restaurant_id = '3620596c-d551-4311-ba1d-cc16de7717e0'; -- Altimate Sushi
update public.drop_partners set pin = '9480' where restaurant_id = '458129c0-dedf-4f30-9636-ec5137defc9b'; -- A Sugar Affair
update public.drop_partners set pin = '7567' where restaurant_id = '217dd09d-0857-4cef-b7b9-9e6cef335796'; -- Il Padrino
update public.drop_partners set pin = '0368' where restaurant_id = 'f976a505-f1b0-494c-8cd3-0fb35e5d5ece'; -- Coffee Eight
update public.drop_partners set pin = '6751' where restaurant_id = '0be1215e-d635-48c9-8cae-651a8857a0b9'; -- Pirates Pizza
update public.drop_partners set pin = '6688' where restaurant_id = '83047d84-71d1-455f-ab26-b663194035a0'; -- Makalapo
update public.drop_partners set pin = '3796' where restaurant_id = '3a319288-f8a7-4663-82e9-a7ad49ca4ff9'; -- Chez Tino

-- ---------- Guest PIN redeem: drop PIN only, once per day ----------
create or replace function public.drop_pin_redeem(
  p_secret text, p_code text, p_phone text, p_restaurant uuid, p_pin text, p_max_fails int
) returns table (result text, tries_left int, at timestamptz)
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_m public.drop_members;
  v_pin text;
  v_at timestamptz;
begin
  perform public.drop_auth(p_secret);
  select * into v_m from public.drop_members m where m.code = p_code for update;
  if not found or v_m.phone <> p_phone then return query select 'not_found', 0, null::timestamptz; return; end if;
  select r.redeemed_at into v_at from public.drop_redemptions r
   where r.member_id = v_m.id and r.restaurant_id = p_restaurant and r.redeem_day = public.drop_today();
  if v_at is not null then return query select 'used', 0, v_at; return; end if;
  if v_m.pin_fails >= p_max_fails then return query select 'locked', 0, null::timestamptz; return; end if;
  select d.pin into v_pin from public.drop_partners d where d.restaurant_id = p_restaurant and d.active;
  if not found then return query select 'not_partner', 0, null::timestamptz; return; end if;
  if v_pin is null then return query select 'no_pin', 0, null::timestamptz; return; end if;

  if v_pin <> coalesce(p_pin, '') then
    update public.drop_members set pin_fails = pin_fails + 1 where id = v_m.id;
    return query select 'wrong', greatest(0, p_max_fails - v_m.pin_fails - 1), null::timestamptz; return;
  end if;

  insert into public.drop_redemptions (member_id, restaurant_id, via, redeem_day)
  values (v_m.id, p_restaurant, 'pin', public.drop_today())
  returning redeemed_at into v_at;
  update public.drop_members set pin_fails = 0 where id = v_m.id;
  return query select 'ok', 0, v_at;
end $$;

-- ---------- Code status: "used" only if redeemed here today ----------
create or replace function public.drop_code_status(p_secret text, p_code text, p_phone text, p_restaurant uuid)
returns table (found boolean, redeemed_at timestamptz)
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare v_m public.drop_members;
begin
  perform public.drop_auth(p_secret);
  select * into v_m from public.drop_members m where m.code = p_code;
  if not found or v_m.phone <> p_phone then return query select false, null::timestamptz; return; end if;
  return query select true, (select r.redeemed_at from public.drop_redemptions r
                              where r.member_id = v_m.id and r.restaurant_id = p_restaurant and r.redeem_day = public.drop_today());
end $$;

-- ---------- Staff redeem (no longer used by the dashboard; kept consistent): once per day ----------
create or replace function public.drop_staff_redeem(p_restaurant uuid, p_staff uuid, p_code text, p_max_fails int)
returns table (result text, at timestamptz, first_name text, phone_tail text)
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_m public.drop_members;
  v_end text;
  v_fails int;
  v_at timestamptz;
  v_name text;
begin
  if not exists (select 1 from public.drop_partners d where d.restaurant_id = p_restaurant and d.active) then
    return query select 'not_partner', null::timestamptz, null::text, null::text; return;
  end if;
  perform pg_advisory_xact_lock(hashtext('drop-staff:' || p_restaurant::text));
  select count(*) into v_fails from public.drop_staff_attempts a
   where a.restaurant_id = p_restaurant and not a.ok and a.created_at > now() - interval '15 minutes';
  if v_fails >= p_max_fails then return query select 'locked', null::timestamptz, null::text, null::text; return; end if;
  select * into v_m from public.drop_members m where m.code = p_code and p_code ~ '^\d{6}$' for update;
  if not found then
    insert into public.drop_staff_attempts (restaurant_id, user_id, ok) values (p_restaurant, p_staff, false);
    return query select 'not_found', null::timestamptz, null::text, null::text; return;
  end if;
  insert into public.drop_staff_attempts (restaurant_id, user_id, ok) values (p_restaurant, p_staff, true);
  select nullif(split_part(trim(u.full_name), ' ', 1), '') into v_name from public.users u where u.id = v_m.user_id;
  select r.redeemed_at into v_at from public.drop_redemptions r
   where r.member_id = v_m.id and r.restaurant_id = p_restaurant and r.redeem_day = public.drop_today();
  if v_at is not null then return query select 'used', v_at, v_name, right(v_m.phone, 2); return; end if;
  select s.value into v_end from public.drop_settings s where s.key = 'end_date';
  if v_end ~ '^\d{4}-\d{2}-\d{2}$' and now() > (v_end || 'T23:59:59+04:00')::timestamptz then
    return query select 'expired', null::timestamptz, null::text, null::text; return;
  end if;
  insert into public.drop_redemptions (member_id, restaurant_id, via, redeemed_by, redeem_day)
  values (v_m.id, p_restaurant, 'staff', p_staff, public.drop_today())
  returning redeemed_at into v_at;
  return query select 'redeemed', v_at, v_name, right(v_m.phone, 2);
end $$;

-- ---------- Dashboard: show the one drop PIN ----------
create or replace function public.drop_staff_info(p_restaurant uuid)
returns table (partner boolean, pins text[])
language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from public.drop_partners d where d.restaurant_id = p_restaurant and d.active),
         coalesce((select array[d.pin] from public.drop_partners d
                    where d.restaurant_id = p_restaurant and d.active and d.pin is not null), '{}');
$$;

create or replace function public.drop_staff_pins(p_restaurant uuid)
returns table (pin text, offer_title text)
language sql stable security definer set search_path = public, pg_temp as $$
  select d.pin, 'Privé Drops PIN'::text
    from public.drop_partners d
   where d.restaurant_id = p_restaurant and d.active and d.pin is not null;
$$;

revoke all on function public.drop_today() from public;
grant execute on function public.drop_today() to anon, authenticated, service_role;
revoke all on function public.drop_pin_redeem(text, text, text, uuid, text, int) from public;
grant execute on function public.drop_pin_redeem(text, text, text, uuid, text, int) to anon, authenticated, service_role;
revoke all on function public.drop_code_status(text, text, text, uuid) from public;
grant execute on function public.drop_code_status(text, text, text, uuid) to anon, authenticated, service_role;
revoke all on function public.drop_staff_redeem(uuid, uuid, text, int) from public, anon, authenticated;
grant execute on function public.drop_staff_redeem(uuid, uuid, text, int) to service_role;
revoke all on function public.drop_staff_info(uuid) from public, anon, authenticated;
grant execute on function public.drop_staff_info(uuid) to service_role;
revoke all on function public.drop_staff_pins(uuid) from public, anon, authenticated;
grant execute on function public.drop_staff_pins(uuid) to service_role;

commit;
