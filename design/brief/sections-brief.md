# Sections below the first fold: art direction, one file per section

Read `design-brief.md` first (copy, decisions, design system, Christmas rules, quality bar) and `dc-authoring.md` (format). This file says what each remaining section must be. The first fold (ribbon, nav, hero, deal tile, Drops strip, 1-2-3 band) is already designed: your section must look like it was drawn by the same hand. Reuse its BASE block verbatim and its visual vocabulary (chips, pills, heading pattern, card radii, shadows, festive motifs).

Whole-page rhythm (top to bottom), so neighbours never share a layout or a ground:

| # | File | Anchor | Ground | Layout word | Festive motif (one per fold) |
|---|---|---|---|---|---|
| 1 | Hero.dc.html (+ DropTile.dc.html) | `#drop` | festive NIGHT (navy into night green, fairy lights, gold), then a white 1-2-3 band | split | garland, gold baubles, gift-wrapped doors |
| 2 | Tiers.dc.html | `#membership` | warm peach `#fff7f3` (the first DAYLIGHT section) | three cards + equation | the flamboyant canopy in bloom entering from a top corner, one tier bauble per card, the coin |
| 3 | Statement.dc.html | none | white, full-bleed photo pills inside the sentence | statement | none (rest) |
| 4 | AppShow.dc.html | `#app` | corporate navy panel, full bleed | staggered phones | a few petals/sparkles at depth |
| 5 | Partners.dc.html | `#partners` | peach wash | grid of doors | keyhole doors / gift boxes |
| 6 | Faq.dc.html | `#faq` | white | two columns: picture + accordion | none |
| 7 | Merchants.dc.html (includes the footer) | `#merchants` | navy into night green, then `#080808` footer | photo + form card | one fairy-light garland along the top edge |

The page idea (binding): "Night falls on the first fold, then the page wakes into a bright Mauritian Christmas day." The first fold is the festive night. Everything below is daylight on the corporate peach and white grounds, where the festive accents are the flamboyant in vermilion bloom, petals, keyhole baubles and gold. Dark returns twice as bookends: the app showcase (corporate navy stage) and the merchant close (navy into night green with one garland), ending in the black footer.

Shared rules for every section file
- Root element: `<section class="pp xx-root" id="...">` (or `<div>` when no anchor), fluid width, `container-type:inline-size`, inner container `max-width:1200px` with side padding 120px at desktop width shrinking to 24px on a phone (use `padding-inline: clamp(20px, 8.33cqw, 120px)` on the inner wrapper or container-query rules).
- Vertical padding 112 to 136 px desktop, 64 to 72 px phone.
- Section heading: a white label chip (radius 9, hairline `#e0baaa`, 16 to 18 px regular), then the two-part heading (DM Sans 800 line + Libre Baskerville bold italic accent), then at most ONE sentence.
- "Less text, more imagery": at most about 45 words of running copy per section outside cards. Every section has at least one real picture (photo, app screen or the coin).
- Scroll reveals: progressive enhancement, per the BASE block. Must look complete in canvas mode.
- Phone (560 px and below): its own composition. Check at 390.
- Unknown facts stay bracketed placeholders. No alcohol cues. No emoji. Icons are inline stroke SVG, 1.75 stroke, round caps.

---

## 2. Tiers.dc.html: founding membership pre-sale (`#membership`)

Job: sell the idea "pay half now, get all of it back as credits", then let people pick a tier. The client: "add to cart and buy now"; "whatever you pay right now, you are going to get the same amount as credits"; "It should say Coming soon on Plus and on Black".

Composition (desktop):
- Header row, two columns. Left: chip `Founding membership · pre-sale`, heading `50% off.` / *`100% back in Privé Credits.`*, sentence `Whatever you pay today comes back as Privé Credits when the app launches. 1 credit = MUR 1.` Right: the "equation" as a picture, not text: a price ticket `MUR 4,000 today` → an arrow → the big glossy coin (coin.png, about 180 px, soft shadow, slight tilt) → `4,000 Privé Credits at launch`. Make it feel like money coming back: the corporate dashed-border stat chips are the right vocabulary for the two amounts.
- Three tier cards in a row, equal top, the Black card featured (taller, scale about 1.03, sits a little higher). Card anatomy, top to bottom: hanging tier bauble at the card's top edge (green / blue / night with gold rim; from the motif kit), the app tier pill (`Privé` in serif italic + `Starter` / `Plus` / `Black`), a five-word promise (`The easy way in.` / `For the weekly regular.` / `Everything, and first in line.`), price block (struck-through was price where given, the now price very large at 800, `/yr` small, a `50% off` tag in orange), the credits-back line with a small coin (`Pay MUR 4,000 today, get 4,000 Privé Credits back`) in a highlighted capsule, benefit list with icons (short lines from the brief), the tag `Coming soon with the app` (Plus and Black; a small gold or blue outlined tag with a clock or sparkle icon), a full-width 56 px pill button.
  - Starter: white card, green accents. Button outline orange `Get Starter · MUR 100`.
  - Plus: white card with a pale blue wash and blue accents (app Plus blue). Button blue gradient (app Book Now gradient) `Get Plus · MUR 4,000`.
  - Black: night card (`#0E0C18` to `#272020`, gold hairline, gold text gradient `#FDD77C → #FFE3A0` for the pill and price), label `Most perks`. It carries pictures: a strip of two or three small rounded photos for its perks (`Members-only curated events`: the string-lights sunset photo; `Bottomless mocktails`: the frangipani mocktail tray or the soda pour; `1+1 offers`: the top-down shared table). Button brand gradient `Get Black · MUR 7,000`.
- Under the cards, one centred reassurance line with a small shield/calendar icon: `Your 12 months start the day the app launches, not today.` and a muted `Pay with [PAYMENT METHODS] · Prices include VAT [CONFIRM]`.
- Each card button is an `<a href="Checkout.dc.html">` styled as the button (prototype link to the checkout artboard).
- Cashback multiples from the app may appear as the app's stat style: `0.5%`, `1.5%` with a `3x` coin badge, `3%` with a `6x` coin badge.
Phone: cards stack, Black FIRST (it is the featured one), each card compact; the equation becomes a single row above the cards.

## 3. Statement.dc.html: the tagline moment

`Mauritius goes out.` / `PassPrivé pays you back.` Two lines, very large (DM Sans 800, about 84 to 96 px desktop, 40 to 44 px phone), ink on white, the second line's `pays you back.` in orange serif italic. Inside the sentence, at word height, sit small rounded photo capsules (a "sentence is the layout" device): after `Mauritius` a pill-shaped crop of the leaning-palm lagoon photo; after `goes out.` a pill crop of the shared-table photo; before `pays` the coin. Words light up one by one on scroll (muted 30% → full), per the authoring guide, and everything is fully lit in canvas mode and with reduced motion. Generous air above and below (this is the page's one rest). Nothing else in the section.

## 4. AppShow.dc.html: the app, in pictures (`#app`)

Job: "what else is part of PassPrivé", shown with the real app screens "in a parallax kind of effect": cashback on receipts, deals, pay in the app, curated events, bookings. "Very less text, more imagery."

Composition: a full-bleed corporate navy panel (radial orange glow at the top over `#14223d → #0e192d`) with rounded top corners (48 px) so it rises out of the white section above like a stage.
- Top: chip (dark variant), heading in white `And that's just` / *`the first drop.`* (serif line in the peach-to-gold or the orange gradient), kicker `Discover · Book · Pay · Repeat` as four small pills.
- The stage: five phones in a staggered arc, the centre one biggest and highest. Each phone is a CSS frame (near-black bezel `#0b0f1a`, radius 44, 8 px bezel, subtle highlight edge, deep shadow) holding one real screen image (object-fit cover, top aligned). Left to right: `app-home-wellness`, `app-deals-mode`, **`app-bill-summary-coin` (centre)**, `app-booking-details`, `app-use-cashback`. Each phone carries one caption chip pinned to its edge (white chip, orange dot, at most five words): `Dining, shopping, wellness`, `Reveal deals near you`, `Pay the bill in app`, `Book tables, skip the call`, `Cashback on every bill`.
- Parallax: each phone drifts at its own speed with `animation-timeline: view()` (small symmetric offsets, alternating direction), inside `@supports`; a static composed stagger otherwise.
- Two satellite cards overlap the stage edges, at different depths: (a) **Receipts**: a CSS-drawn paper receipt (zigzag bottom edge, a few grey lines, `MUR 2,450`) with the coin popping out and a chip `Snap a receipt, get cashback`; (b) **Events**: a ticket-shaped card with the string-lights sunset photo, a gold `Members only` tag and `Events for members only`.
- A floating coin with chip `1 credit = MUR 1`.
- Bottom of the panel: one line + link `Early members get it first.` **`Redeem Drop 01`** (anchors to `#drop`).
Phone: the phones become a horizontal snap-scrolling row inside an `overflow-x:auto` box (centre phone first), satellites stack under it as two cards side by side.

## 5. Partners.dc.html: corporate partners teaser (`#partners`)

The client: "upcoming corporate partners... keep the same and just blur the logo so that it is enough for people to understand". We do NOT have the real logo files or permissions, so build the mechanism with stand-ins the client will swap.
- Chip `Corporate partners`, heading `Squint.` / *`You know a few of these.`*, sentence `Telecom, payments, banking and more. Revealed when the app launches.`
- A grid of eight "doors" (4 x 2 desktop, 2 x 4 phone), same family as the Drops doors in the first fold: each a white rounded card (radius 24) with frosted glass over a blurred logo stand-in. The stand-in is an abstract mark built from two or three simple shapes plus a short grey bar "wordmark", in a believable corporate colour (vary: deep blue, red, green, orange, teal, purple, navy, yellow), with `filter: blur(9px)` and slight saturation, so it reads as "a real logo, blurred". NEVER draw or name a real company's logo. A small keyhole lock medallion sits on each door's corner; label `Revealed at launch` once for the grid, not on every door.
- On hover or focus a door opens a crack (rotateY a few degrees) and the blur reduces slightly (to 6px), never to legible.
- One line under the grid: `Early members find out first.`

## 6. Faq.dc.html (`#faq`)

Two columns. Left: chip `Questions`, heading `Good to know` / *`before you sip.`*, and a tall rounded photo (the burger + orange mocktail picture) with a small floating coin. Right: six-item accordion (first open), 64 px rows, plus/minus icon, answers at most 40 words, bracketed placeholders kept:
1. `What is PassPrivé?` → `Mauritius' everyday savings app. Find outlets, book tables, pay your bill in the app, redeem deals and earn cashback as Privé Credits. The app launches [LAUNCH WINDOW].`
2. `What is a Privé Drop?` → `A deal released to early members before the app launches, one at a time. Each drop has a set number of codes and an end date. When the codes are gone, so is the drop.`
3. `How do I use my code at CocoChill?` → `Order your plates, show your code, and your server enters it. One free mocktail per plate, up to [MAX PER TABLE] per table. Dine-in only, until [END DATE].`
4. `Why do you need my mobile number?` → `It is your membership, and it keeps the drop to one code per person. We use it to send your code and to tell you when the app is live. You can opt out anytime.`
5. `How does founding membership work?` → `Pay the founding price today. The same amount comes back as Privé Credits when the app launches, and your 12 months start that day.`
6. `What if the app launches late?` → `[POLICY NEEDED: refund terms if launch slips]`
Accordion is real: buttons with `aria-expanded`, state in the component.

## 7. Merchants.dc.html: merchant close + footer (`#merchants`)

The client: "if you're a merchant and you'd like to enrol, click here... put a form to express their interest."
- Band: navy into night green (`#0e192d → #0C2A20`), a fairy-light garland along the top edge (motif kit), rounded top corners 48 px.
- Left: chip (dark variant) `For merchants`, heading in white `Want to be` / *`the next drop?`* (gold-to-peach serif), one sentence `Fill your quiet tables with new regulars. Tell us about your place and we'll call you within [SLA].`, then a large rounded photo (the top-down shared lunch table) with the three corporate dashed stat chips overlapping its lower edge ONLY as placeholders: `[MERCHANTS] partners`, `[MEMBERS] early members`, `[DROPS] drops live`.
- Right: a white form card (radius 32, deep shadow), title `Express your interest`, fields with visible labels and 56 px inputs: `Business name`, `Your name`, `Mobile number` (fixed `+230` chip), `Type of business` (a row of selectable pills: Restaurant or café · Shop · Hotel or spa · Activity · Other), `Town or area`. Consent line `We'll use these details only to contact you about partnering with PassPrivé. Privacy Notice`. Button: the corporate solid blue pill (`#0031d3`) `I'm interested`. Real validation (name + 8-digit number required) and an inline success state replacing the form: a tick, `Thanks. We'll call you within [SLA].`, link `Send another`.
- Footer inside the same file: `#080808`, white logo (pp-logo-white.svg), `Discover · Book · Pay · Repeat`, link row `Drops · Membership · The app · For merchants`, legal row `Terms · Privacy Notice · Drop terms · © 2026 PassPrivé`, sign-off in serif italic `Zwaye Nwel from all of us at PassPrivé.`
Phone: photo first (short crop), then the form card full width.

---

## Supporting artboards (separate screens on the canvas)

### Flow.dc.html: the redeem journey, step by step (static storyboard, w about 3400)
One row of seven tiles, each a `<dc-import name="DropTile" initial-step="...">` at 440 px wide inside a soft phone-width column, in order: `deal`, `phone`, `otp`, `code`, `venue`, `used`, `soldout`. Above each: a numbered caption (bauble number + four or five words: `1 · Taps Redeem deal`, `2 · Mobile number + consent`, `3 · 6-digit SMS code`, `4 · Promo code revealed`, `5 · Shows it at CocoChill`, `6 · Merchant validates`, `Edge · All codes claimed`). Between columns a thin arrow (a separate element, not one big SVG). Under steps 3 and 4, a small SMS bubble mock with the exact texts: `482917 is your PassPrive code. Valid for 5 minutes. Never share it.` and `PassPrive: your CocoChill code is COCO 482 917. Free mocktail with every plate. Valid to [date]. Show it to staff.` Peach ground, title in the heading pattern: `The redeem journey,` / *`start to sip.`*

### Validate.dc.html: the merchant's side (interactive, 834 x 1112 tablet or 430 x 900 phone frame)
"On the restaurant's page, just enter the promo code and it says validated." One screen for a staff phone / till tablet, per flow-spec section 2: header `CocoChill · Drop 01: Free mocktail with every plate` with the PassPrivé mark and `[TODAY]`; counters `Redeemed today [N]` and `Total [N] of [CODES TOTAL]`; the code field with fixed `COCO` prefix and six digits grouped 3+3 (64 px tall, numeric), button `Check code` (auto-checks on the 6th digit); result card states: idle hint `Type the 6 digits on the guest's screen.`; **Valid** (green, tick, `Valid · Free mocktail with every plate`, `Early member · +230 5••• ••45`, `Valid until [END DATE]`, primary `Mark as redeemed`, secondary `Cancel`); **Validated** (big tick stamp, `Validated · 19:42`, `Undo` and `Next code`); **Already used** (amber); **No such code** (red). Prototype logic: `482917` → Valid; `111111` → Already used; anything else → No such code. Every state uses icon + words, never colour alone. Navy app-like header, peach ground, same components as the rest. A list `Last 5 today` with sample rows marked as sample.

### Checkout.dc.html: founding membership checkout (interactive, 1440 x 1000 page)
Rail `1 Choose · 2 Review · 3 Pay`. Left: tier selector (three compact selectable rows with the tier pills, Black preselected), order summary card: `Privé Black · founding membership`, `MUR 14,000` struck, `MUR 7,000 today`, `7,000 Privé Credits back at launch` with the coin, `12 months, starting on launch day`, `[REFUND POLICY]`. Right: `Pay with` placeholder method tiles (`[PAYMENT METHOD 1]`...), button `Pay MUR 7,000`, then the confirmation state: `Welcome, founding member.` `Your 7,000 Privé Credits arrive on launch day.` with a gold gift tag showing the credits. Selecting a tier updates every amount.

### Share.dc.html: the link preview (static, 1200 x 630)
The og:image people will see in WhatsApp before the page: the deal photo on the right, `Free mocktail with every plate` huge, `Drop 01 · CocoChill`, the logo, a festive touch. Plus, below the image in the same artboard, a WhatsApp-style link preview bubble showing title `Skip the waitlist. Sip a mocktail.` and description `Free mocktail with every plate at CocoChill. Early members only.`

### Mobile.dc.html: the phone page (390 wide)
Only `<dc-import name="Main" hint-size="390px,6000px"></dc-import>` inside a 390 px wide root.
