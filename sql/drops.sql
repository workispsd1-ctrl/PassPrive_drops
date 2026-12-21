create table if not exists public.drop_settings (
  key text primary key,
  value text not null default '',
  note text
);

insert into public.drop_settings (key, value, note) values
  ('codes_total', '', 'Number of promo codes in this drop, e.g. 300. Blank = no cap.'),
  ('end_date', '', 'Fallback last day (YYYY-MM-DD) if the database offer has no end date.'),
  ('next_drop_date', '', 'When Drop 02 lands, as text to show, e.g. "15 January".'),
  ('max_per_table', '', 'Most free mocktails per table, e.g. 4.'),
  ('launch_window', '', 'When the app launches, as text, e.g. "in early 2027".'),
  ('callback_sla', '', 'Merchant form promise, e.g. "2 working days".'),
  ('partners_count', '', 'Partner count shown in the merchant section.'),
  ('drops_live', '', 'Number of drops live, shown in the merchant section.')
on conflict (key) do nothing;

create table if not exists public.drop_members (
  id uuid primary key default gen_random_uuid(),
  drop_key text not null,
  phone text not null,
  mode text not null default 'claim' check (mode in ('claim', 'list')),
  consent_version text,
  created_at timestamptz not null default now(),
  verified_at timestamptz not null default now(),
  code text unique check (code is null or code ~ '^\d{6}$'),
  code_issued_at timestamptz,
  redeemed_at timestamptz,
  redeemed_via text check (redeemed_via is null or redeemed_via in ('staff', 'pin')),
  pin_fails int not null default 0,
  unique (drop_key, phone)
);
create index if not exists drop_members_redeemed_idx on public.drop_members (drop_key, redeemed_at desc) where redeemed_at is not null;

create table if not exists public.drop_merchant_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  business text not null,
  name text not null,
  phone text not null,
  type text,
  town text
);

create table if not exists public.drop_orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  session_id text not null unique,
  merchant_trace text,
  tier text,
  plan_id text,
  amount_mur numeric,
  phone text,
  status text not null
);

create table if not exists public.drop_server_keys (
  id int primary key default 1 check (id = 1),
  secret_sha256 text not null,
  created_at timestamptz not null default now()
);

alter table public.drop_settings enable row level security;
alter table public.drop_members enable row level security;
alter table public.drop_merchant_leads enable row level security;
alter table public.drop_orders enable row level security;
alter table public.drop_server_keys enable row level security;
revoke all on public.drop_settings, public.drop_members, public.drop_merchant_leads, public.drop_orders, public.drop_server_keys from anon, authenticated;

create or replace function public.drop_luhn(p text) returns text
language plpgsql immutable set search_path = public, pg_temp as $$
declare
  s int := 0;
  d int;
  n int := length(p);
begin
  for i in 0..n - 1 loop
    d := substr(p, n - i, 1)::int;
    if i % 2 = 0 then
      d := d * 2;
      if d > 9 then d := d - 9; end if;
    end if;
    s := s + d;
  end loop;
  return ((10 - (s % 10)) % 10)::text;
end $$;

create or replace function public.drop_auth(p_secret text) returns void
language plpgsql stable security definer set search_path = public, extensions, pg_temp as $$
begin
  if p_secret is null or length(p_secret) < 32 or not exists (
    select 1 from public.drop_server_keys k
     where k.secret_sha256 = encode(extensions.digest(p_secret, 'sha256'), 'hex')
  ) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
end $$;

create or replace function public.drop_settings_get(p_secret text)
returns table (key text, value text)
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  perform public.drop_auth(p_secret);
  return query select s.key, s.value from public.drop_settings s;
end $$;

create or replace function public.drop_record_member(
  p_secret text, p_drop text, p_phone text, p_mode text, p_consent_version text, p_open boolean, p_codes_total int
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

  insert into public.drop_members (drop_key, phone, mode, consent_version)
  values (p_drop, p_phone, p_mode, nullif(p_consent_version, ''))
  on conflict (drop_key, phone) do update
    set verified_at = now(),
        consent_version = coalesce(nullif(excluded.consent_version, ''), public.drop_members.consent_version)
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

create or replace function public.drop_counts(p_secret text, p_drop text) returns table (issued int, members int)
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  perform public.drop_auth(p_secret);
  return query select (count(*) filter (where m.code is not null))::int, count(*)::int
    from public.drop_members m where m.drop_key = p_drop;
end $$;

create or replace function public.drop_member_by_code(p_secret text, p_code text)
returns table (id uuid, phone text, code text, redeemed_at timestamptz, pin_fails int)
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  perform public.drop_auth(p_secret);
  return query select m.id, m.phone, m.code, m.redeemed_at, m.pin_fails from public.drop_members m where m.code = p_code;
end $$;

create or replace function public.drop_set_redeemed(p_secret text, p_id uuid, p_at timestamptz, p_via text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  perform public.drop_auth(p_secret);
  if p_at is null then
    update public.drop_members set redeemed_at = null, redeemed_via = null where id = p_id;
  else
    update public.drop_members
       set redeemed_at = p_at, redeemed_via = case when p_via = 'pin' then 'pin' else 'staff' end, pin_fails = 0
     where id = p_id;
  end if;
end $$;

create or replace function public.drop_set_pin_fails(p_secret text, p_id uuid, p_fails int) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  perform public.drop_auth(p_secret);
  update public.drop_members set pin_fails = greatest(0, p_fails) where id = p_id;
end $$;

create or replace function public.drop_redemptions(p_secret text, p_drop text)
returns table (code text, redeemed_at timestamptz)
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  perform public.drop_auth(p_secret);
  return query select m.code, m.redeemed_at from public.drop_members m
    where m.drop_key = p_drop and m.redeemed_at is not null order by m.redeemed_at desc;
end $$;

create or replace function public.drop_add_lead(
  p_secret text, p_business text, p_name text, p_phone text, p_type text, p_town text
) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  perform public.drop_auth(p_secret);
  insert into public.drop_merchant_leads (business, name, phone, type, town)
  values (left(p_business, 200), left(p_name, 200), left(p_phone, 20), left(p_type, 100), left(p_town, 200));
end $$;

create or replace function public.drop_upsert_order(
  p_secret text, p_session_id text, p_merchant_trace text, p_tier text, p_plan_id text, p_amount numeric, p_phone text, p_status text
) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  perform public.drop_auth(p_secret);
  insert into public.drop_orders (session_id, merchant_trace, tier, plan_id, amount_mur, phone, status)
  values (p_session_id, p_merchant_trace, p_tier, p_plan_id, p_amount, p_phone, p_status)
  on conflict (session_id) do update
    set merchant_trace = excluded.merchant_trace, tier = excluded.tier, plan_id = excluded.plan_id,
        amount_mur = excluded.amount_mur, phone = excluded.phone, status = excluded.status, updated_at = now();
end $$;

create or replace function public.drop_set_order_status(p_secret text, p_session_id text, p_status text)
returns setof public.drop_orders
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  perform public.drop_auth(p_secret);
  return query update public.drop_orders set status = p_status, updated_at = now()
    where session_id = p_session_id returning *;
end $$;

create or replace function public.drop_offer(p_secret text, p_offer uuid)
returns table (id uuid, title text, description text, start_at timestamptz, end_at timestamptz, is_active boolean, merchant_name text, merchant_address text)
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  perform public.drop_auth(p_secret);
  return query select o.id, o.title, o.description, o.start_at, o.end_at, o.is_active, r.name, r.full_address
    from public.restaurant_offers o join public.restaurants r on r.id = o.restaurant_id
   where o.id = p_offer;
end $$;

create or replace function public.drop_offer_pin_check(p_secret text, p_offer uuid, p_pin text) returns text
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare
  v_pin text;
begin
  perform public.drop_auth(p_secret);
  select p.pin into v_pin from public.offer_redeem_pins p where p.kind = 'restaurant_offer' and p.offer_id = p_offer;
  if v_pin is null or v_pin !~ '^\d{4,6}$' then return 'none'; end if;
  return case when v_pin = p_pin then 'ok' else 'wrong' end;
end $$;

-- Launch partners shown on the landing page: live offers of the restaurants the server names, nothing else.
drop function if exists public.drop_partner_offers(text, uuid[]);
create function public.drop_partner_offers(p_secret text, p_restaurants uuid[])
returns table (restaurant_id uuid, restaurant_name text, area text, city text, cover_image text, title text, description text)
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  perform public.drop_auth(p_secret);
  return query select r.id, r.name, r.area, r.city, r.cover_image, o.title, o.description
    from public.restaurant_offers o join public.restaurants r on r.id = o.restaurant_id
   where o.restaurant_id = any (p_restaurants[1:20])
     and o.is_active and r.is_active
     and (o.start_at is null or o.start_at <= now())
     and (o.end_at is null or o.end_at >= now())
   order by array_position(p_restaurants, o.restaurant_id), o.created_at;
end $$;

do $$
declare f text;
begin
  foreach f in array array[
    'drop_settings_get(text)',
    'drop_record_member(text, text, text, text, text, boolean, int)',
    'drop_counts(text, text)',
    'drop_member_by_code(text, text)',
    'drop_set_redeemed(text, uuid, timestamptz, text)',
    'drop_set_pin_fails(text, uuid, int)',
    'drop_redemptions(text, text)',
    'drop_add_lead(text, text, text, text, text, text)',
    'drop_upsert_order(text, text, text, text, text, numeric, text, text)',
    'drop_set_order_status(text, text, text)',
    'drop_offer(text, uuid)',
    'drop_offer_pin_check(text, uuid, text)',
    'drop_partner_offers(text, uuid[])'
  ] loop
    execute format('revoke all on function public.%s from public', f);
    execute format('grant execute on function public.%s to anon, authenticated, service_role', f);
  end loop;
end $$;

revoke all on function public.drop_auth(text) from public, anon, authenticated;
revoke all on function public.drop_luhn(text) from public, anon, authenticated;
