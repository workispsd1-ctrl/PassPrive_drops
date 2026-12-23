-- Privé Drops: redeem from the partner dashboard, per-restaurant PINs, and a PassPrivé account per guest.
-- Apply once to the PassPrivé database (after drops.sql). Safe to re-run.
--
-- * drop_partners: the restaurants taking part. Only their staff can validate codes, only their PINs work.
-- * drop_members gains the guest's account (user_id).
-- * drop_redemptions: one row per guest per restaurant. A number gets one deal at each restaurant, and can
--   still redeem at the other drop restaurants with the same code.
-- * drop_staff_attempts: failed code checks per restaurant, to stop staff accounts guessing codes.
-- * Redemption is one locked statement (staff or guest PIN), so a code can never be redeemed twice.
-- * Backward compatible: the old functions stay until both sites are deployed, then run
--   2026-12-23-merchant-redeem-cleanup.sql to remove them.

begin;

create table if not exists public.drop_partners (
  restaurant_id uuid primary key references public.restaurants(id) on delete cascade,
  sort int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.drop_partners (restaurant_id, sort) values
  ('2a77dd5b-e7c7-490c-a434-0262dda5f4cd', 1),
  ('3620596c-d551-4311-ba1d-cc16de7717e0', 2),
  ('458129c0-dedf-4f30-9636-ec5137defc9b', 3),
  ('217dd09d-0857-4cef-b7b9-9e6cef335796', 4),
  ('f976a505-f1b0-494c-8cd3-0fb35e5d5ece', 5),
  ('0be1215e-d635-48c9-8cae-651a8857a0b9', 6),
  ('83047d84-71d1-455f-ab26-b663194035a0', 7),
  ('3a319288-f8a7-4663-82e9-a7ad49ca4ff9', 8)
on conflict (restaurant_id) do nothing;

alter table public.drop_members
  add column if not exists user_id uuid references auth.users(id) on delete set null;
create index if not exists drop_members_user_idx on public.drop_members (user_id) where user_id is not null;

create table if not exists public.drop_redemptions (
  id bigint generated always as identity primary key,
  member_id uuid not null references public.drop_members(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  redeemed_at timestamptz not null default now(),
  via text not null check (via in ('staff', 'pin')),
  redeemed_by uuid references auth.users(id) on delete set null,
  unique (member_id, restaurant_id)
);
create index if not exists drop_redemptions_restaurant_idx on public.drop_redemptions (restaurant_id, redeemed_at desc);

create table if not exists public.drop_staff_attempts (
  id bigint generated always as identity primary key,
  restaurant_id uuid not null,
  user_id uuid not null,
  ok boolean not null,
  created_at timestamptz not null default now()
);
create index if not exists drop_staff_attempts_idx on public.drop_staff_attempts (restaurant_id, created_at desc);

alter table public.drop_partners enable row level security;
alter table public.drop_staff_attempts enable row level security;
alter table public.drop_redemptions enable row level security;
revoke all on public.drop_partners, public.drop_staff_attempts, public.drop_redemptions from anon, authenticated;

-- ---------- Drop page (server secret) ----------

-- Same as before, plus the guest's PassPrivé account. (The 7-argument version stays for the live site until cleanup.)
create or replace function public.drop_record_member(
  p_secret text, p_drop text, p_phone text, p_mode text, p_consent_version text, p_open boolean, p_codes_total int, p_user_id uuid
) returns table (code text, redeemed_at timestamptz)
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_row public.drop_members;
  v_issued int;
  v_base text;
  v_digits text;
begin
  perform public.drop_auth(p_secret);
  if p_phone !~ '^\+2305\d{7}$' then raise exception 'Mauritian mobile numbers only' using errcode = '22023'; end if;
  if p_mode not in ('claim', 'list') then raise exception 'bad mode' using errcode = '22023'; end if;

  perform pg_advisory_xact_lock(hashtext('drop:' || p_drop));

  insert into public.drop_members (drop_key, phone, mode, consent_version, user_id)
  values (p_drop, p_phone, p_mode, nullif(p_consent_version, ''), p_user_id)
  on conflict (drop_key, phone) do update
    set verified_at = now(),
        consent_version = coalesce(nullif(excluded.consent_version, ''), public.drop_members.consent_version),
        user_id = coalesce(excluded.user_id, public.drop_members.user_id)
  returning * into v_row;

  if p_mode = 'claim' and v_row.code is null and p_open then
    select count(*) into v_issued from public.drop_members m where m.drop_key = p_drop and m.code is not null;
    if coalesce(p_codes_total, 0) = 0 or v_issued < p_codes_total then
      loop
        v_base := lpad(floor(random() * 100000)::int::text, 5, '0');
        v_digits := v_base || public.drop_luhn(v_base);
        exit when not exists (select 1 from public.drop_members m where m.code = v_digits);
      end loop;
      update public.drop_members
         set code = v_digits, code_issued_at = now(), mode = 'claim'
       where id = v_row.id
      returning * into v_row;
    end if;
  end if;

  return query select case when p_mode = 'claim' then v_row.code end, v_row.redeemed_at;
end $$;

-- The guest's code at one restaurant: when it was redeemed there (null = not yet). Only for the owner's phone.
create or replace function public.drop_code_status(p_secret text, p_code text, p_phone text, p_restaurant uuid)
returns table (found boolean, redeemed_at timestamptz)
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare v_m public.drop_members;
begin
  perform public.drop_auth(p_secret);
  select * into v_m from public.drop_members m where m.code = p_code;
  if not found or v_m.phone <> p_phone then return query select false, null::timestamptz; return; end if;
  return query select true, (select r.redeemed_at from public.drop_redemptions r where r.member_id = v_m.id and r.restaurant_id = p_restaurant);
end $$;

-- The guest types the PIN the restaurant gave them. The PIN must be one of that restaurant's live offer
-- PINs (offer_redeem_pins, the same PINs the app uses) and the restaurant must be a drop partner.
-- Result: ok | used | not_found | locked | not_partner | no_pin | wrong.
create or replace function public.drop_pin_redeem(
  p_secret text, p_code text, p_phone text, p_restaurant uuid, p_pin text, p_max_fails int
) returns table (result text, tries_left int, at timestamptz)
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_m public.drop_members;
  v_any boolean;
  v_ok boolean;
  v_at timestamptz;
begin
  perform public.drop_auth(p_secret);
  select * into v_m from public.drop_members m where m.code = p_code for update;
  if not found or v_m.phone <> p_phone then return query select 'not_found', 0, null::timestamptz; return; end if;
  select r.redeemed_at into v_at from public.drop_redemptions r where r.member_id = v_m.id and r.restaurant_id = p_restaurant;
  if v_at is not null then return query select 'used', 0, v_at; return; end if;
  if v_m.pin_fails >= p_max_fails then return query select 'locked', 0, null::timestamptz; return; end if;
  if not exists (select 1 from public.drop_partners d where d.restaurant_id = p_restaurant and d.active) then
    return query select 'not_partner', 0, null::timestamptz; return;
  end if;

  select count(*) > 0, coalesce(bool_or(p.pin = p_pin), false) into v_any, v_ok
    from public.offer_redeem_pins p join public.restaurant_offers o on o.id = p.offer_id
   where p.kind = 'restaurant_offer' and p.restaurant_id = p_restaurant and p.orphaned_at is null
     and o.is_active and (o.start_at is null or o.start_at <= now()) and (o.end_at is null or o.end_at >= now())
     and p.pin ~ '^\d{4,6}$';
  if not v_any then return query select 'no_pin', 0, null::timestamptz; return; end if;

  if not v_ok then
    update public.drop_members set pin_fails = pin_fails + 1 where id = v_m.id;
    return query select 'wrong', greatest(0, p_max_fails - v_m.pin_fails - 1), null::timestamptz; return;
  end if;

  insert into public.drop_redemptions (member_id, restaurant_id, via) values (v_m.id, p_restaurant, 'pin')
  returning redeemed_at into v_at;
  update public.drop_members set pin_fails = 0 where id = v_m.id;
  return query select 'ok', 0, v_at;
end $$;

-- ---------- Partner dashboard (service role only; the dashboard checks the staff member first) ----------

-- Is this restaurant a drop partner, and which PINs can guests use there.
create or replace function public.drop_staff_info(p_restaurant uuid)
returns table (partner boolean, pins text[])
language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from public.drop_partners d where d.restaurant_id = p_restaurant and d.active),
         coalesce((select array_agg(distinct p.pin order by p.pin)
            from public.offer_redeem_pins p join public.restaurant_offers o on o.id = p.offer_id
           where p.kind = 'restaurant_offer' and p.restaurant_id = p_restaurant and p.orphaned_at is null
             and o.is_active and (o.end_at is null or o.end_at >= now()) and p.pin ~ '^\d{4,6}$'), '{}');
$$;

-- Staff validate a guest's code: checks and redeems in one step. One deal per guest per restaurant: a code
-- already redeemed at another drop restaurant is still valid here.
-- Result: redeemed | used | not_found | expired | locked | not_partner.
-- Only this restaurant's own data comes back: the guest's first name and the last two digits of their number.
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

  -- One restaurant, one lock: attempts are counted and checked without races.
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

  select r.redeemed_at into v_at from public.drop_redemptions r where r.member_id = v_m.id and r.restaurant_id = p_restaurant;
  if v_at is not null then
    return query select 'used', v_at, v_name, right(v_m.phone, 2); return;
  end if;

  select s.value into v_end from public.drop_settings s where s.key = 'end_date';
  if v_end ~ '^\d{4}-\d{2}-\d{2}$' and now() > (v_end || 'T23:59:59+04:00')::timestamptz then
    return query select 'expired', null::timestamptz, null::text, null::text; return;
  end if;

  insert into public.drop_redemptions (member_id, restaurant_id, via, redeemed_by) values (v_m.id, p_restaurant, 'staff', p_staff)
  returning redeemed_at into v_at;
  return query select 'redeemed', v_at, v_name, right(v_m.phone, 2);
end $$;

-- Undo a staff redemption made here in the last 60 seconds (a tap by mistake).
create or replace function public.drop_staff_undo(p_restaurant uuid, p_code text) returns boolean
language plpgsql security definer set search_path = public, pg_temp as $$
declare n int;
begin
  delete from public.drop_redemptions r
   using public.drop_members m
   where m.id = r.member_id and m.code = p_code and r.restaurant_id = p_restaurant and r.via = 'staff'
     and r.redeemed_at > now() - interval '60 seconds';
  get diagnostics n = row_count;
  return n > 0;
end $$;

-- This restaurant's redemptions, newest first: no codes beyond their last 3 digits, no full numbers.
create or replace function public.drop_staff_recent(p_restaurant uuid, p_limit int)
returns table (at timestamptz, code_tail text, first_name text, phone_tail text, via text, total bigint, today bigint)
language sql stable security definer set search_path = public, pg_temp as $$
  with mine as (
    select r.redeemed_at, r.via, m.code, m.phone, m.user_id
      from public.drop_redemptions r join public.drop_members m on m.id = r.member_id
     where r.restaurant_id = p_restaurant
  )
  select x.redeemed_at, right(x.code, 3),
         (select nullif(split_part(trim(u.full_name), ' ', 1), '') from public.users u where u.id = x.user_id),
         right(x.phone, 2), x.via,
         (select count(*) from mine),
         (select count(*) from mine y where (y.redeemed_at at time zone 'Indian/Mauritius')::date = (now() at time zone 'Indian/Mauritius')::date)
    from mine x order by x.redeemed_at desc limit least(greatest(p_limit, 1), 50);
$$;

-- ---------- Grants ----------

revoke all on function public.drop_record_member(text, text, text, text, text, boolean, int, uuid) from public;
grant execute on function public.drop_record_member(text, text, text, text, text, boolean, int, uuid) to anon, authenticated, service_role;
revoke all on function public.drop_pin_redeem(text, text, text, uuid, text, int) from public;
grant execute on function public.drop_pin_redeem(text, text, text, uuid, text, int) to anon, authenticated, service_role;
revoke all on function public.drop_code_status(text, text, text, uuid) from public;
grant execute on function public.drop_code_status(text, text, text, uuid) to anon, authenticated, service_role;

revoke all on function public.drop_staff_info(uuid) from public, anon, authenticated;
revoke all on function public.drop_staff_redeem(uuid, uuid, text, int) from public, anon, authenticated;
revoke all on function public.drop_staff_undo(uuid, text) from public, anon, authenticated;
revoke all on function public.drop_staff_recent(uuid, int) from public, anon, authenticated;
grant execute on function public.drop_staff_info(uuid) to service_role;
grant execute on function public.drop_staff_redeem(uuid, uuid, text, int) to service_role;
grant execute on function public.drop_staff_undo(uuid, text) to service_role;
grant execute on function public.drop_staff_recent(uuid, int) to service_role;

commit;
