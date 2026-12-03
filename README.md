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

- **Redeeming needs no SMS code**: number + consent tick -> promo code straight away (`/api/drops/claim`), one code per number.
- **Data** lives in one **Google Sheet**, through the PassPrivé Apps Script web app (`NEXT_PUBLIC_LAUNCH_SHEET_URL` + `DROPS_SHEET_TOKEN`; install the upgraded script from `docs/launch-sheet.gs`): tabs `Drop` (settings the team edits: stock, end date, next drop date, counts), `Members` (consent record + promo code + redemption), `Merchant leads`, `Orders`. Tabs are created on first use. Empty `Drop` values are simply not shown on the page.
- **Founding membership payment** uses **iVeri**, exactly like the app and passprive.com: the member verifies their number (PassPrivé account), then pays; `/membership/checkout/return` verifies and activates. Prices come from the app's `subscription` plans.

`DROPS_MOCK=1` runs everything against the in-memory mock instead (any 8-digit number starting with 5; the promo code is `COCO 482 917`). The e2e tests use it: `DROPS_MOCK=1 E2E_PORT=3200 npx playwright test`.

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
| `/drop-terms` | Drop 01 terms (dates and stock from the Sheet) |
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
  server/backend.ts       route logic: members, promo codes and redemptions in the Google Sheet
  server/membership.ts    member sign-in + iVeri payment
  server/store.ts         the Google Sheet tabs; google-sheets.ts calls the Apps Script web app
  server/mock-backend.ts  in-memory mock (DROPS_MOCK=1)
  styles/base.css         design tokens and shared primitives
  assets/images/          every image used (credits: docs/IMAGE-CREDITS.md)
design/                   design source: briefs, research, the design-canvas files, kit, screenshots
docs/                     handoff and image credits
e2e/                      Playwright smoke tests
```

The live design canvas (private; ask the owner for access) is at https://claude.ai/artifact/QtGgZFuQHaAAHbx6UK7BTG.
