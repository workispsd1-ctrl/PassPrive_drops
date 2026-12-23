-- Run AFTER the new drops site and partner dashboard are deployed (after 2026-12-23-merchant-redeem.sql).
-- Removes the functions only the old public staff screen and the old drop page used. Until this runs,
-- the old secret-gated functions still exist, but nothing in the new code calls them.
begin;
drop function if exists public.drop_record_member(text, text, text, text, text, boolean, int);
drop function if exists public.drop_set_redeemed(text, uuid, timestamptz, text);
drop function if exists public.drop_set_pin_fails(text, uuid, int);
drop function if exists public.drop_redemptions(text, text);
commit;
