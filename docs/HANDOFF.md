# Developer handoff: PassPrivé Privé Drops

This is the production-ready front end of the soft-launch page, built from the approved design. It renders the design pixel for pixel at every width, every flow is clickable, and it runs end to end against a **mock backend**. Your job is mainly the backend: SMS codes, promo codes, payments, the staff login. The **[placeholders](#3-placeholders-the-client-must-fill)** and **[client decisions](#4-open-client-decisions)** below must be settled before launch.

## Contents

1. [How the code is organised](#1-how-the-code-is-organised)
2. [What to build: integration checklist](#2-what-to-build-integration-checklist)
3. [Placeholders the client must fill](#3-placeholders-the-client-must-fill)
4. [Open client decisions](#4-open-client-decisions)
5. [API contracts](#5-api-contracts)
6. [Quality: what was verified](#6-quality-what-was-verified)
7. [Known limitations](#7-known-limitations)
8. [Deploying](#8-deploying)
9. [Design source](#9-design-source)

---

## 1. How the code is organised

**One folder per section, three files each.**

| File | Role |
|---|---|
| `XView.tsx` | Markup only, converted from the design file. Copy is literal text in here. Everything dynamic comes in through the `m` prop (its type `XModel` is declared at the top) and refs through their own props. |
| `X.tsx` | Logic: state, handlers, API calls. Builds `m` and renders `<XView>`. Client component. |
| `X.css` | The section's styles. Every class carries the section's prefix (`hero-`, `tier-`, `stm-`, `app-`, `part-`, `faq-`, `mer-`, `dt-` for the deal tile, `val-`, `co-`), so the files are global CSS without clashes. |

**Shared styles.** `src/styles/base.css` holds the design tokens (as custom properties on `.pp`; every section root carries `class="pp"`) and the shared primitives: `pp-h2` + `pp-serif` heading pattern, `pp-chip`, `pp-btn` and variants, `pp-cat`, `pp-stat`, `pp-ph` (placeholder highlight), `pp-wrap`, `pp-sec`. They sit in low-priority cascade layers (`@layer ppbase, ppfx`): a section's own rules always win, whatever order the stylesheets load in. Festive motif rules (`fx-` classes: baubles, garland, petals, doors) are copied into the sections that use them, also inside `@layer ppfx`.

**Responsive.** Sections use **container queries**, not media queries (each root is a size container). The main breakpoints are 1120 px (hero and grids go to one column), 900 px and 560 px (phone layouts). Media queries are only used for `prefers-reduced-motion`.

**Motion.** Scroll reveals are progressive enhancement (`src/lib/useReveal.ts`): content is visible in the server HTML; once a section mounts it gets `pp-js` and children with `data-reveal` fade up as they enter. The app showcase parallax is pure CSS (`animation-timeline: view()`, static where unsupported). Everything respects reduced motion.

**Fonts.** DM Sans (variable, with the optical-size axis) and Libre Baskerville (italic accent words), self-hosted through `next/font` in `src/app/layout.tsx` and exposed as `--font-dm-sans` and `--font-libre-baskerville`.

**Images.** Every image is imported once in `src/lib/images.ts` and used as `img.<name>.src`. Static imports give hashed, long-cached URLs. They are plain `<img>` tags on purpose: the design's CSS sizes and crops each image, and the files are already optimised (WebP, or JPEG at q78 and a 1600 px maximum). Move individual images to `next/image` if you want responsive variants; check the layout when you do. Credits: `docs/IMAGE-CREDITS.md`.

**SVG symbols.** `src/components/shared/SharedSymbols.tsx` defines the keyhole glyph, sparkle and petal once per page (`<use href="#fx-g">`). The deal tile, checkout and staff screen carry their own prefixed symbols.

**Where to change what.**

| To change | Edit |
|---|---|
| Copy, placeholders | the `XView.tsx` of that section (search for the text; placeholders are `<span className="pp-ph">`) |
| Drop facts used by code (code prefix, directions link, consent version) | `src/lib/drop.ts` |
| Phone number rules | `src/lib/phone.ts` (client) and the server equivalent |
| Prices and tiers | `src/components/sections/tiers/TiersView.tsx`, `Tiers.tsx` (`AMOUNT`), `src/components/checkout/Checkout.tsx` (`TIERS`) |
| Images | replace the file in `src/assets/images/` under the same name, or change `src/lib/images.ts` |
| Page title, description, share image | `src/app/layout.tsx`, `src/app/opengraph-image.jpg` (source: `design/og-image/`) |

---

## 2. What to build: integration checklist

Everything the page needs from a backend goes through the API routes in `src/app/api/**`. Each route handler currently calls a function in **`src/server/mock-backend.ts`**: replace those functions with real implementations and keep the request and response shapes in `src/lib/api-types.ts`. The browser side (`src/lib/api.ts`) does not need to change. Each mock function has a comment describing the real behaviour.

The mock keeps state in memory: it resets on restart and is not shared between serverless instances. It is **not for production**.

### Must have before launch

- [ ] **SMS one-time code** (`/api/drops/otp/request`, `/api/drops/otp/verify`).
  - Code: 6 digits, valid 5 minutes. Allow 5 tries, then lock the number for 15 minutes.
  - Sending limits: 3 per number per 15 minutes, 5 per day. Add an invisible bot check before sending (SMS-pumping fraud).
  - SMS text, under 140 characters, ending with the line `@<your-domain> #123456` so phones can autofill it: `123456 is your PassPrive code. Valid for 5 minutes. Never share it.`
  - Sender name: `PassPrive`, without the accent (sender IDs allow 11 characters and no accents).
  - Mauritius has no two-way SMS through most international aggregators, so put an opt-out **link** in marketing messages rather than "Reply STOP".
- [ ] **Early members and consent records.**
  - Store the number, the consent wording version (`DROP.consentVersion`), a timestamp and the OTP verification id (Data Protection Act 2017).
  - The checkbox is unticked by default and required.
- [ ] **Promo codes**, issued on successful verification for `mode: "claim"`.
  - Format: `COCO` plus 6 digits, the last one a Luhn check digit, digits only (letter names differ between English, French and Kreol).
  - One code per number per drop. Asking again returns the same code.
  - Respect stock: when it runs out, return `outcome: "listed"`.
  - Send the code by SMS too: `PassPrive: your CocoChill code is COCO 482 917. Free mocktail with every plate. Valid to <date>. Show it to staff.`
- [ ] **Staff screen access.**
  - `/merchant/validate` and `/api/merchant/codes/*` must sit behind venue authentication (a PIN per device, or a login). The middleware (proxy) is a natural place for this.
  - Staff never see the guest's full number.
- [ ] **Code validation** (`check`, `redeem`, `undo`).
  - Timestamps come from the server.
  - Undo is allowed for 60 seconds.
  - Optional: poll the guest's code status every 10 s on the code screen, so it flips to "used" when the venue validates it.
- [ ] **Live drop data.** Replace `[CODES LEFT] of [CODES TOTAL]`, the end date and the drop dates with real values (server-rendered or fetched). Show only real numbers: no seeded counters, no fake timers.
- [ ] **Merchant interest form** (`/api/merchant/interest`): store the lead and notify the partnerships team.
- [ ] **Legal pages**: `/terms`, `/privacy` and `/drop-terms` are placeholders listing what each must contain. They must be live before the first SMS goes out.

### Founding membership (if payment is taken on this page)

- [ ] `/api/membership/checkout` creates the order and a payment session and returns `redirectUrl`; the page then redirects to it.
  - Payment methods exist for MCB Juice, MauCAS QR, my.t money, blink by Emtel and Apple Pay (through MCB); which ones depends on your provider.
  - Confirm payment by **webhook** before issuing the membership.
  - Show prices VAT-inclusive if PassPrivé is VAT registered.
  - Put the refund terms on the review step before payment.
- [ ] The confirmation screen is drawn (`initialView="done"`). Return the provider's success URL to `/membership/checkout` and show that state.

### Should have

- [ ] **Returning visitors.** Keep a verified session on the device for 30 days, or until the drop ends. The tile then opens on "Show my code" with no new OTP. Not built yet; the `code` step already renders a stored code.
- [ ] **Sold-out and ended states.** The tile supports `initialStep="soldout"`; drive it from drop data. The waitlist path ("Tell me first") is already wired (`mode: "list"`).
- [ ] **Analytics.** The flow spec lists the events (`design/research/flow-spec.md`, section 6). The minimum funnel is number entered, OTP sent, OTP verified, code revealed, code validated.
- [ ] **WhatsApp OTP fallback** after two resends, if the WhatsApp Business API is set up.

---

## 3. Placeholders the client must fill

Every unknown fact is a bracketed placeholder on a yellow tint (`<span className="pp-ph">`). Search the code for `pp-ph` to find each one. **Do not ship a bracket.**

| Placeholder | Where |
|---|---|
| `[END DATE]`, `[START DATE]`, `[DATE]` (Drop 02 date) | Deal tile, FAQ, hero Drops strip, staff screen, drop terms |
| `[CODES LEFT]`, `[CODES TOTAL]` | Deal tile, staff screen (should become live data) |
| `[MAX PER TABLE]`, `[ELIGIBLE DISHES]`, `[ELIGIBLE MOCKTAILS]`, `[ADDRESS]` | FAQ, drop terms |
| `[LAUNCH WINDOW]` | FAQ |
| `[POLICY NEEDED: refund terms if the launch slips]` | FAQ |
| `[PAYMENT METHODS]`, `[PAYMENT METHOD 1..3]`, `[CONFIRM]` (VAT) | Tiers, checkout |
| `[REFUND POLICY]`, `[LEGAL NAME]`, `[BRN]`, `[TERMS]`, `[PRIVACY NOTICE]`, `[ORDER NO.]` | Checkout |
| `[RETENTION PERIOD]`, `[LEGAL ENTITY]` | Deal tile ("How we use your number") |
| `[SLA]` (call-back promise), `[N]` (partner, member and drop counts) | Merchant section |
| `[LEGAL TEXT NEEDED]` | `/terms`, `/privacy`, `/drop-terms` |

---

## 4. Open client decisions

From the research (`design/research/copy-deck.md` section 14 and `flow-spec.md` section 7):

1. **"Was" prices.** The page shows Plus *was MUR 8,000* and Black *was MUR 14,000* (from the brief), but the app and corporate site strike through 6,000 and 9,000. "50% off" is only lawful if the higher prices are genuine.
2. **Starter tier.** Is MUR 100 one-off or yearly? Is it a "PrivéStarter" rename of the app's "PrivéFree"?
3. **"#1 everyday savings app of Mauritius".** It needs a basis on file. The hero chip and metadata use it.
4. **Consent.** One required tick box (as built) or a second optional box for wider marketing? Also confirm the minimum age (18 is written), the channels (SMS and WhatsApp) and the opt-out method.
5. **Phone numbers.** Local 5-prefix numbers only (as built), or also 7-prefix tourist and non-citizen SIMs?
6. **CocoChill.** Confirm the name (spelled "CocoChill"), its logo and photos, which dishes and mocktails count, and the opening hours. "Closed Tuesdays" appears on the code screen.
7. **Partner logos.** The eight blurred tiles are abstract stand-ins. Use real logos, under the same blur, only with each partner's written permission.
8. **App screenshots.** They show real merchant names; confirm these may appear publicly.
9. **Kreol copy.** Have a native speaker check "Zwaye Nwel" and "Alavot".
10. **Alcohol rules.** Mauritius bars advertising free or discounted alcohol, so keep every word and picture strictly mocktail.

---

## 5. API contracts

Types live in `src/lib/api-types.ts`. All endpoints are `POST` with a JSON body.

| Route | Body | Success | Errors |
|---|---|---|---|
| `/api/drops/otp/request` | `{ phone, consent, consentVersion, mode }` | `{ ok: true, resendAfterSec, expiresInSec }` | `invalid_phone`, `consent_required`, `rate_limited` (429), `send_failed` |
| `/api/drops/otp/verify` | `{ phone, otp, mode }` | `{ ok: true, outcome: "code", code, validUntil, memberNo }` or `{ ok: true, outcome: "listed" }` | `wrong_code` (+ `triesLeft`), `expired`, `locked`, `server_error` |
| `/api/merchant/codes/check` | `{ digits }` | `{ status: "valid" \| "used" \| "notfound" \| "expired", usedAt }` | |
| `/api/merchant/codes/redeem` | `{ digits }` | `{ ok: true, at }` | `not_valid` (409) |
| `/api/merchant/codes/undo` | `{ digits }` | `{ ok: true, at }` | |
| `/api/merchant/interest` | `{ business, name, phone, type, town }` | `{ ok: true }` | `invalid`, `server_error` |
| `/api/membership/checkout` | `{ tier, method }` | `{ ok: true, orderId, redirectUrl }` | `invalid`, `payment_failed` |

`phone` is always the 8 national digits (`52512345`), with no `+230`. Errors are returned as `{ ok: false, error }` with a 4xx status, and the UI shows the matching message: see `DropTile.tsx`.

---

## 6. Quality: what was verified

- **Design parity.** Every element of every section was compared with the design canvas at 360, 390, 900 and 1440 px wide (`design/tools/compare-next.js`). All matched within 1.5 px, and the page heights are identical. Full-page pixel difference is under 0.2%, all in the intended changes: real legal links in the footer, and the shared SVG symbols defined once.
- **Flows.** `e2e/landing.spec.ts` passes on desktop Chrome and a Pixel 7 profile. It covers:
  - the first fold;
  - the full redeem flow, including validation errors and a pasted `+230` number;
  - the FAQ and the merchant form;
  - tier card to checkout to mock payment;
  - the staff screen (valid, redeem, undo, already used, not found);
  - no console errors on the page.
- **Static checks.** `npm run lint` and `npm run typecheck` are clean.
- **Accessibility.** Built in from the design:
  - real buttons, links and labelled inputs;
  - visible focus rings, and `aria-live` and `role="alert"` on errors;
  - reduced-motion support and 44 px touch targets.

  Still worth a manual screen-reader pass before launch.
- **SEO and social.** Title, description, Open Graph and Twitter tags are in place. The share image (`opengraph-image.jpg`, 1200 x 630) matters most: most visitors will first see the page as a WhatsApp link preview. `robots.txt` keeps out `/merchant`, `/preview` and `/api`, and `sitemap.xml` is generated.

---

## 7. Known limitations

- The **staff screen** is designed for a till tablet: a fixed 834 px wide screen, centred. A phone layout was not designed.
- The **sample history rows** on the staff screen are illustrative: replace them with the venue's real redemptions.
- **`cacheComponents`** (a Next 16 option) is not enabled; every page is static apart from the API routes.
- The **countdown, member number and wallet passes** from the flow spec are not built.
- The design canvas files in `design/canvas/project/` are the source the views were converted from. After launch, the React code is the source of truth.

---

## 8. Deploying

- **Vercel** is the simplest host for Next.js; any Node 20.9+ server works too (`npm run build && npm start`).
- Set `NEXT_PUBLIC_SITE_URL` to the public URL. It is used for canonical and share URLs, the sitemap and the WhatsApp share text.
- Add the backend secrets listed in `.env.example` as you integrate. Never commit them.
- Decide whether a time-limited drop page should be indexed. If the URL is reused per drop, keep the title generic and swap the share image and `og:title` for each new drop.

---

## 9. Design source

- **`design/README.md`.** What is in the design folder: briefs, research (corporate and app design systems, venue, copy deck, flow spec with Mauritius legal constraints, Christmas art direction), the design kit, the canvas source files and screenshots.
- **The design canvas** (private; ask the owner to share it): https://claude.ai/artifact/QtGgZFuQHaAAHbx6UK7BTG
- **`design/tools/dc2tsx.py`.** The converter that produced the `*View.tsx` and `*.css` files from the canvas files, kept for traceability. The views were edited by hand afterwards (dynamic code, ids, links, API errors), so do not regenerate them over your changes.
