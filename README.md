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

Everything works out of the box against a **mock backend**: any 8-digit number starting with 5, tick the box, then any 6 digits. The promo code is always `COCO 482 917`.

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
| `/membership/checkout#starter`, `#plus`, `#black` | Founding-membership checkout (payment mocked) |
| `/merchant/validate` | Staff screen at the venue: type a code, mark it redeemed (protect before launch) |
| `/terms`, `/privacy`, `/drop-terms` | Placeholders until counsel supplies the text |
| `/preview/redeem-flow` | Internal QA board: every state of the redeem flow side by side (noindex) |

## Where things are

```
src/
  app/                    routes, layout (fonts, metadata), share image, API route handlers
  components/
    drop-tile/            the deal tile = the whole redeem flow (deal, phone, OTP, code, venue, used, sold out)
    sections/             hero, tiers, statement, app-show, partners, faq, merchants (+ footer)
    checkout/             founding-membership checkout
    merchant-validate/    staff validation screen
    redeem-flow/          internal preview board
  lib/                    API client and types, phone helpers, drop config, images, scroll reveal
  server/mock-backend.ts  THE MOCK: replace with real SMS, database and payments
  styles/base.css         design tokens and shared primitives
  assets/images/          every image used (credits: docs/IMAGE-CREDITS.md)
design/                   design source: briefs, research, the design-canvas files, kit, screenshots
docs/                     handoff and image credits
e2e/                      Playwright smoke tests
```

The live design canvas (private; ask the owner for access) is at https://claude.ai/artifact/QtGgZFuQHaAAHbx6UK7BTG.
