# PassPrivé · Privé Drops landing page

The soft-launch page for PassPrivé, Mauritius' everyday savings app. Instead of a waitlist, early members redeem real deals one drop at a time; Drop 01 is a free mocktail with every plate at CocoChill.

Built with **Next.js 16** (App Router), **React 19** and **TypeScript**. Plain CSS, no UI framework.

**Developer handoff:** read [`docs/HANDOFF.md`](docs/HANDOFF.md). It covers what is mocked, what to build, the API contracts, every placeholder and the open client decisions.

## Quick start

```bash
nvm use            # Node 22 (see .nvmrc); Node 20.9+ works
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

**Live services** (fill `.env.local`, see `.env.example`):

- **Redeeming**: Mauritian mobile (+230 5XXX XXXX) + consent -> 6-digit SMS code from the PassPrivé SMS service (`/api/drops/otp/request`, `/api/drops/otp/verify`) -> promo code, one per number. At the venue, staff type the code on `/merchant/validate`, or the guest types the coupon code the staff give them (`/api/drops/redeem-pin`, 5 wrong tries locks that code). For now the coupon code is `Launchdeal` (exact, capital L) for every venue, set in `src/server/offer.ts`; the partner dashboard will generate codes later.
- **The offer** comes from the database: `DROP_OFFER_ID` is a `restaurant_offers` id. Its merchant name, title, start/end dates and active switch drive the tile.
- **Data** lives in the PassPrivé Supabase database, reached with the public anon key plus a server-only `DROPS_DB_SECRET` (`SUPABASE_URL` + `SUPABASE_ANON_KEY` + `DROPS_DB_SECRET`). The tables are closed to the anon key; the server calls `drop_*` functions that first check the secret's sha256 against `drop_server_keys`. Tables: `drop_settings` (key/value the team edits: codes_total, next_drop_date, max_per_table, …; blank = not shown), `drop_members` (consent, promo code, redemption, one row per number per drop), `drop_merchant_leads`, `drop_orders`. Codes are issued by the `drop_record_member` function under a lock, so stock can't be oversold.
- **Founding membership payment** uses **iVeri**, exactly like the app and passprive.com: the member verifies their number (PassPrivé account), then pays; `/membership/checkout/return` verifies and activates. Prices come from the app's `subscription` plans.

`DROPS_MOCK=1` runs everything against the in-memory mock instead (any 8-digit number starting with 5; any SMS code except 000000; the promo code is `COCO 482 917`; coupon code `Launchdeal`). The e2e tests use it: `DROPS_MOCK=1 E2E_PORT=3200 npx playwright test`.

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint (Next.js core web vitals + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |
| `npx playwright test` | End-to-end smoke tests, desktop and phone (first run: `npx playwright install chromium`) |

## Pages

| Route | What it is |
|---|---|
| `/` | The landing page |
| `/membership/checkout#plus`, `#black` | Founding-membership checkout: sign in by SMS, pay by card through iVeri |
| `/membership/checkout/return` | Where iVeri sends the member back: verifies the payment, activates the membership |
| `/merchant/validate` | Staff screen at the venue: type a code, mark it redeemed (protect before launch) |
| `/terms`, `/privacy` | Redirect to passprive.com's Terms and Privacy Notice |
| `/drop-terms` | Drop 01 terms (dates from the offer, stock from `drop_settings`) |
| `/preview/redeem-flow` | Internal QA board: every state of the redeem flow side by side (noindex) |

## Where things are

```
src/
  app/                    routes, layout (fonts, metadata), share image, API route handlers
  components/
    drop-tile/            the deal tile = the whole redeem flow (deal, phone, code, venue, used, sold out)
    sections/             hero, tiers, statement, app-show, partners, faq, merchants (+ footer)
    checkout/             founding-membership checkout
    merchant-validate/    staff validation screen
    redeem-flow/          internal preview board
  lib/                    API client and types, phone helpers, drop config, images, scroll reveal
  server/backend.ts       route logic: SMS codes, promo codes, merchant coupon code, redemptions
  server/membership.ts    member sign-in + iVeri payment
  server/store.ts         drop tables in Supabase (db.ts); offer.ts reads the offer + holds the coupon code
  server/mock-backend.ts  in-memory mock (DROPS_MOCK=1)
  styles/base.css         design tokens and shared primitives
  assets/images/          every image used (credits: docs/IMAGE-CREDITS.md)
design/                   design source: briefs, research, the design-canvas files, kit, screenshots
docs/                     handoff and image credits
e2e/                      Playwright smoke tests
```

The live design canvas (private; ask the owner for access) is at https://claude.ai/artifact/QtGgZFuQHaAAHbx6UK7BTG.
