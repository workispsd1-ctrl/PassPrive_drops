-- Privé Drops: the partner dashboard lists each guest PIN with the offer it belongs to.
-- A restaurant can have several live offers, each with its own 4-digit PIN; any of them redeems the drop.
-- Same filter as drop_pin_redeem, so the dashboard shows exactly the PINs that work right now.
-- New function (drop_staff_info is unchanged), so the deployed dashboard keeps working until it is redeployed.

create or replace function public.drop_staff_pins(p_restaurant uuid)
returns table (pin text, offer_title text)
language sql stable security definer set search_path = public, pg_temp as $$
  select p.pin, nullif(trim(o.title), '')
    from public.offer_redeem_pins p
    join public.restaurant_offers o on o.id = p.offer_id
   where p.kind = 'restaurant_offer' and p.restaurant_id = p_restaurant and p.orphaned_at is null
     and o.is_active and (o.start_at is null or o.start_at <= now()) and (o.end_at is null or o.end_at >= now())
     and p.pin ~ '^\d{4,6}$'
     and exists (select 1 from public.drop_partners d where d.restaurant_id = p_restaurant and d.active)
   order by o.title nulls last, p.pin;
$$;

revoke all on function public.drop_staff_pins(uuid) from public, anon, authenticated;
grant execute on function public.drop_staff_pins(uuid) to service_role;
