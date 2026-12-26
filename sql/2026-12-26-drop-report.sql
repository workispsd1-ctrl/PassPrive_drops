-- Privé Drops: read-only live report for the team's Google Sheet (docs/drops-report-sheet.gs).
-- The sheet calls drop_report(token) every few minutes. The token's SHA-256 is stored here, never the token.
-- The report only reads: per-restaurant counts (with who redeemed), each redemption with the guest's full name
-- and phone number, and each sign-up (first name, last 2 digits). No emails. It cannot redeem or change anything.

create table if not exists public.drop_report_keys (
  id bigint generated always as identity primary key,
  secret_sha256 text not null unique,
  created_at timestamptz not null default now()
);
alter table public.drop_report_keys enable row level security;
revoke all on public.drop_report_keys from public, anon, authenticated;

insert into public.drop_report_keys (secret_sha256)
values ('308e8f2126c6f09c73b4457fed4cf4f4f666cf55985ddfa0be1946d00d8d2208')
on conflict (secret_sha256) do nothing;

create or replace function public.drop_report(p_token text)
returns jsonb
language plpgsql stable security definer set search_path = public, extensions, pg_temp as $$
declare
  v_today date := (now() at time zone 'Indian/Mauritius')::date;
begin
  if p_token is null or length(p_token) < 32 or not exists (
    select 1 from public.drop_report_keys k where k.secret_sha256 = encode(extensions.digest(p_token, 'sha256'), 'hex')
  ) then
    raise exception 'not allowed' using errcode = '42501';
  end if;

  return jsonb_build_object(
    'generated_at', to_char(now() at time zone 'Indian/Mauritius', 'YYYY-MM-DD HH24:MI'),
    'totals', (
      select jsonb_build_object(
        'signups', count(*),
        'linked_accounts', count(*) filter (where m.user_id is not null),
        'people_redeemed', (select count(distinct x.member_id) from public.drop_redemptions x
                              join public.drop_members mm on mm.id = x.member_id where mm.drop_key not like 'qa-test%'),
        'redemptions', (select count(*) from public.drop_redemptions x
                          join public.drop_members mm on mm.id = x.member_id where mm.drop_key not like 'qa-test%'),
        'redemptions_today', (select count(*) from public.drop_redemptions x
                          join public.drop_members mm on mm.id = x.member_id
                         where mm.drop_key not like 'qa-test%' and x.redeem_day = v_today))
        from public.drop_members m where m.drop_key not like 'qa-test%'),
    'restaurants', (
      select coalesce(jsonb_agg(row_to_json(t)::jsonb order by t.sort), '[]'::jsonb) from (
        select d.sort, r.name as restaurant,
               count(x.id) as redemptions,
               count(distinct x.member_id) as unique_people,
               count(x.id) filter (where x.redeem_day = v_today) as today,
               count(x.id) filter (where x.redeem_day >= v_today - 6) as last_7_days,
               to_char(max(x.redeemed_at) at time zone 'Indian/Mauritius', 'YYYY-MM-DD HH24:MI') as last_redeemed,
               string_agg(distinct coalesce(nullif(trim(u.full_name), ''), 'Guest') || ' (' || x.phone || ')', ', ') as redeemed_by
          from public.drop_partners d
          join public.restaurants r on r.id = d.restaurant_id
          left join (select x.*, mm.phone, mm.user_id from public.drop_redemptions x join public.drop_members mm on mm.id = x.member_id
                      where mm.drop_key not like 'qa-test%') x on x.restaurant_id = d.restaurant_id
          left join public.users u on u.id = x.user_id
         where d.active
         group by d.sort, r.name) t),
    'redemptions', (
      select coalesce(jsonb_agg(row_to_json(t)::jsonb order by t.at desc), '[]'::jsonb) from (
        select to_char(x.redeemed_at at time zone 'Indian/Mauritius', 'YYYY-MM-DD HH24:MI') as at,
               r.name as restaurant,
               (select nullif(trim(u.full_name), '') from public.users u where u.id = m.user_id) as full_name,
               m.phone as phone,
               x.via
          from public.drop_redemptions x
          join public.drop_members m on m.id = x.member_id
          join public.restaurants r on r.id = x.restaurant_id
         where m.drop_key not like 'qa-test%'
         order by x.redeemed_at desc limit 5000) t),
    'signups', (
      select coalesce(jsonb_agg(row_to_json(t)::jsonb order by t.signed_up desc), '[]'::jsonb) from (
        select to_char(m.created_at at time zone 'Indian/Mauritius', 'YYYY-MM-DD HH24:MI') as signed_up,
               (select nullif(split_part(trim(u.full_name), ' ', 1), '') from public.users u where u.id = m.user_id) as first_name,
               '+230 •••• ••' || right(m.phone, 2) as phone,
               m.user_id is not null as has_account,
               (select count(*) from public.drop_redemptions x where x.member_id = m.id) as redemptions
          from public.drop_members m
         where m.drop_key not like 'qa-test%'
         order by m.created_at desc limit 5000) t)
  );
end $$;

revoke all on function public.drop_report(text) from public;
grant execute on function public.drop_report(text) to anon, authenticated, service_role;
