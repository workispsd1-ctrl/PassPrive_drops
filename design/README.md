# PassPrivé "Privé Drops" landing page: design source

Everything behind the soft-launch landing page design. The Next.js app built from it lives at the repository root (see `../README.md` and `../docs/HANDOFF.md`).

The live, interactive design is on the Claude Design canvas: https://claude.ai/artifact/QtGgZFuQHaAAHbx6UK7BTG (private until shared from the page's Share menu).

## What is where

| Folder | Contents |
|---|---|
| `brief/design-brief.md` | The brief: client quotes, final copy, decisions, design system, Christmas rules, quality bar. Start here. |
| `brief/sections-brief.md` | Art direction for every section and supporting screen. |
| `brief/dc-authoring.md` | How the canvas files (`.dc.html`) are written and previewed. |
| `kit/` | The shared design kit: `BASE.css` (tokens and primitives), `KIT.md` (snippets and rules), `fx.css` and `fx-canopy.html` (festive motifs). |
| `canvas/project/` | The canvas source: one `.dc.html` per artboard and section, plus `canvas.json` (the layout). `Main` is the page (it imports `Hero`, `Tiers`, `Statement`, `AppShow`, `Partners`, `Faq`, `Merchants`; `Hero` imports `DropTile`, the deal tile with the whole redeem flow). `Mobile` is the page at 390 px. `Flow` is the redeem journey storyboard, `Validate` the merchant's code screen, `Checkout` the founding-membership checkout. |
| `screens/` | Screenshots of the finished design: full desktop page, full phone page, the redeem flow storyboard, the merchant validation screen, the checkout and the code reveal. |
| `research/` | Corporate site design system, app design system, CocoChill venue research, copy deck with conversion research, redeem-flow spec with Mauritius legal constraints, Christmas art direction, photo notes. |
| `assets/images/` | Optimised images used by the design (logo, coin, app screens, photography). `assets/assets.md` describes each one; `assets/ids.json` maps file names to the canvas asset ids (`/_blob/<id>`). |
| `assets/credits/` | Photo manifests: source page, photographer and licence for every stock photo. |
| `tools/` | Local preview helpers (`serve.js`, `shot.js`). They expect the canvas runtime file, which is not in this repo. |

## How the page works (for the build)

- The page idea: night falls on the first fold (navy into night green, fairy lights, gold, the deal tile as the lit window), then the page wakes into a bright Mauritian Christmas day (peach and white grounds, the flamboyant in bloom). Dark returns for the app showcase and the merchant close.
- One primary action for the whole page: **Redeem deal**. The redeem flow happens inside the deal tile, in place: deal, mobile number and consent, 6-digit SMS code, promo code on a gold tag, show at venue, used, sold out. No popup and no page change.
- Prototype logic to replace with real services: any 8-digit number starting with 5 and any 6 digits pass; the code is always `COCO 482 917`; the merchant screen accepts `482917` (valid) and `111111` (already used).
- Every shared style (`kit/BASE.css` and the `fx-` motifs) sits in a low-priority cascade layer (`@layer ppbase, ppfx`), so a section's own rules always win whatever order the stylesheets load in. `tools/cascade-check.js` and `tools/order-check.js` verify that.
- Bracketed text with a yellow tint, such as `[END DATE]`, marks a fact the client still has to supply.

Paths written as `<scratch>/...` inside these documents pointed at a temporary working folder; the same files are in this folder (`<scratch>/blobs/src` is `assets/images`, `<scratch>/research` is `research`, `<scratch>/build` is `canvas` and `kit`).

## Things the client still has to confirm

Listed in full in `research/copy-deck.md` section 14 and `research/flow-spec.md` section 7. The main ones:

- "Was" prices: the brief says MUR 8,000 (Plus) and MUR 14,000 (Black); the app and corporate site currently strike through 6,000 and 9,000.
- Drop 01 facts: start and end dates, number of codes, which dishes count as a plate, which mocktails, limit per table.
- The basis for "the #1 everyday savings app of Mauritius".
- Consent wording (one tick box or two), minimum age, SMS and WhatsApp channels, opt-out method.
- Pre-sale terms: when credits are issued, whether they expire, refund terms if the launch slips, payment methods.
- Real partner logos and the partners' permission to show them blurred.
- CocoChill's own photos and logo (the photography here is openly licensed stand-in material from Unsplash, Pexels and Wikimedia Commons; three Wikimedia files need a credit line).
