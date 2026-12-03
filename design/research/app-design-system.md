# PassPrivé app design system, derived from 16 iOS captures

Method: every capture was viewed, then measured with PIL/numpy (flood-fill bounding boxes, corner-radius fits, run-length scans) and with Playwright (rendering candidate fonts and fitting ink width, height and stem thickness to the captures). Values marked "approx" are eyeballed from gradients or textures.

Companion files (all under the scratch directory):

| What | Path |
|---|---|
| Crops + manifest | `<scratch>/assets/app/` (53 PNG + `manifest.json`) |
| Tokens as CSS variables | `<scratch>/research/app-demo/tokens.css` |
| Every component rebuilt in CSS | `<scratch>/research/app-demo/components.css` |
| Demo page + its render | `<scratch>/research/app-demo/demo.html`, `demo.png` |

The CSS rebuild was rendered and compared by eye against the captures: card notches, badges, toggle, plan cards, stat block, coin banner, tier rows and the serif heading all read as the app. It is a faithful approximation, not a pixel match.

## Scale factor (read this first)

- The captures are **1206 x 2622 px = 402 x 874 pt at 3x** (iPhone 16 Pro class), not 393 pt wide. Evidence: at 3.0 px/pt the fitted type sizes land on whole numbers (20, 18, 16, 14, 12, 10 pt); at any other factor they do not.
- **True factor: 3.000 px per pt.** With the brief's 393 pt assumption the factor is 3.069 px/pt, i.e. multiply every pt value below by **0.978**. For a 390 px wide phone mock multiply by **0.970**.
- In the tables, "pt" means px / 3 (real app points). "px@390" is pt x 0.97 rounded to the nearest sensible value. The difference is under 3%, so using the pt number directly as CSS px is acceptable.
- Status bar: glyph ink occupies source rows 77 to 119; the first app pixel on any screen is row 186 (62 pt safe-area inset). The `-nostatus` crops remove rows 0 to 185.

---

## A. Colour

### A1. Core palette (exact samples)

| Token | Hex | Where it is used |
|---|---|---|
| Primary orange | `#FF4800` | Every main CTA fill, selected filter chips, links ("Check all FAQs"), section label "UPGRADE SUMMARY", list bullets, outline-button stroke and text, selected time pill stroke |
| Primary orange, UI rendering | `#FF4E08` | Same colour as rendered on selected plan outline, radio, "POPULAR", stat numerals "3%", "6x" badge. Treat as one token |
| Secondary orange | `#FF6A30` | Card base strip, the softer "Book Now" CTA on booking details, Recommended chip icon and text |
| Disabled orange | `#FE956B` | "Current Plan" disabled CTA (label `#FEF3EF`) |
| Disabled grey | `#D1D1D6` | "Confirm payment" disabled CTA (white label) |
| Link blue | `#0248F6` | Inline "0.5% cashback", "Privé" in the PrivéFree wordmark |
| Label blue | `#2247FF` | "OFFER" flag |
| Night | `#0E0C18` | Toggle track, right side of the Black pill (blue-black, not neutral) |
| Gold | `#FFC53D` | "Yearly" label on the toggle, check mark on the Black card |
| Gold hairline | `#FDE09C` | 1 pt outline of the Black card |
| Amber | `#F5A623` | Info ring on the help banner |

### A2. Gradients (stops sampled along the gradient axis)

| Gradient | Direction | Stops |
|---|---|---|
| "Book Now" blue to violet | left to right | `#1D68FF` 0%, `#2054F1` 20%, `#2639DE` 40%, `#292BD5` 50%, `#2E0FC2` 72%, `#3100B7` 100% |
| Deal strip ("Flat 20% OFF") | left to right | `#FF8844` 0%, `#FF793A` 30%, `#FB632A` 65%, `#F2501C` 100% |
| "Save 33%" pill | about 100deg | `#FF4800` 0 to 30%, `#FF7235` 60%, `#FFAA7C` 100% |
| Deals Mode / Use Cashback active thumb | top to bottom | `#FFD900` 0%, `#FFC500` 55%, `#FFB000` 100%, plus a pale diagonal sheen bottom-right (`#FFD072`); 1 pt white rim; dark shadow to the lower left |
| Privé Black card | layered | top band `#764314` (left) to `#8C4F18` (right); middle `#623610`; bottom `#6B3D13`; edges `#673912` to `#703E14`. Recipe: radial highlight at top-right over `linear-gradient(180deg,#7A4515,#62360F 42%,#62360F 72%,#6C3D13)` with faint grain |
| Coin banner purple to orange | top to bottom | `#DA6146` 0% (with an orange flare `#F3470D` top-centre and `#FEA161` in the top corners), `#BC4744` 25%, `#A4475C` 47%, `#8C4774` 68%, `#70468F` 100% |
| Serif heading "Order & Collect" | top to bottom | `#B24759` to `#74489F` (the same family as the coin banner) |
| Booking row, Plus | left to right | `#80A1FF` 0%, `#567DEA` 33%, `#406ADF` 50%, `#1D4CCE` 78%, `#0134C0` 100% |
| Booking row, Black | left to right | `#211B1B` 0%, `#382D1E` 33%, `#483920` 55%, `#675025` 100% |
| Home header | top to bottom, with a left to right tint | top-left lilac `#C3B0E2`, top-right pink `#F3C4BE`; mauve `#C08BB7` at 60 pt; coral `#DF8A7F` / `#DD7D7A` at 80 to 100 pt; blush `#EDC6BC` at 140 pt; `#FAF2EF` at 177 pt, then white. A 1 pt orange rule (`#FF4901`) closes it |
| Plans screen ground | radial from top-centre | `#FFE9CC` centre, `#FFF2E1` mid, `#FFF7EC` edges, white by 380 pt down |
| Bill screen ground | top to bottom | `#FEECE6` to white over 130 pt |
| Earn-credits hero | top to bottom | `#ECF8ED` 0, `#ABE3B5` 65 pt, `#93DAA0` 100 pt (flat `#8ED79A` to `#99DBA5` through the middle), `#ADE4B6` at the bottom |
| CTA dock glow | top to bottom | `#FED6C6` at the dock edge fading through `#FEEEE7` to white |

### A3. Tier colours

| Tier | Pill fill | Pill text | Price text | Other |
|---|---|---|---|---|
| PrivéFree (green) | `#40915F` top-left to `#1F7148` bottom-right; lighter top glow `#61B178`; pale rim `#BEF3C9` at the bottom edge | "Privé" `#FFFDF5`, "Free" `#FFFFFF` | left to right `#1D6E45` to `#4C9C69` | hero ground `#93DAA0`, hero headline `#FDE5AA` |
| PrivéPlus (blue) | `#006FE2` top-left to `#0044FE` bottom-right; aqua top glow `#0297C4` | "Privé" `#C4F9FF`, "Plus" `#FFFFFF` | left to right `#2C2842` to `#1067A4` | booking row gradient above |
| PrivéBlack (black + gold) | `#272020` left to `#0E0C18` right; gold top glow `#7D6527`; rim `#A49478` / `#FDEECD` | "Privé" `#FFF8F3`, "Black" gold `#FDD77C` to `#FFE3A0` | top to bottom `#FF4E08` to `#8F2F09` | card brown above, gold hairline `#FDE09C` |

The three pills appear to be raster images in the app (soft top glow, hairline rim). The plan-card prices are gradient-filled text.

### A4. Cashback, status and chip colours

| Element | Fill | Text / icon |
|---|---|---|
| "0.5% Cashback" capsule | `#E9FBEF` top to `#D6F6D7` bottom | `#134526` |
| "GUARANTEED" tab | `#57AA45` | white |
| "Use Cashback" capsule | `#E6FAF2` top to `#D9FBFC` bottom | `#164628` |
| "ON PAYMENT" tab | `#4EA8B9` | white |
| "Instant book" chip | `#CEF9D4` (to `#C6F8CE`) | text `#083D17`, bolt `#2D583E` |
| "Recommended" chip | `#FFF1EA` | `#FF6A30` |
| Rating pill (lists) | `#217C00` | white |
| Rating pill (reviews) | `#007C40` | white |
| "You save" pill | `#EBFAF0` | `#15803D` |
| Booking card glow | green tint around a white card: `#CFE7D7` at the edge fading out over about 14 pt | |

### A5. Warm surfaces

| Surface | Hex | Border |
|---|---|---|
| Cream panel (stat block, feature tiles) | `#FFF7EE` | none |
| Peach table / bar | `#FFF7F2` (`#FFF7F3`) | `#FFE4D5` / `#FFD9C7`, 1 pt |
| Bill table | `#FFFEFD` top to `#FFF2ED` bottom | `#FFD3C2` 1 pt, dashed dividers `#FFD7BE` (4 pt dash, 2 pt gap) |
| Note panel (6x cashback note) | `#FFEFE6` | none |
| Selected pill / selector fill | `#FFE3D9` | `#FF4800` 1 pt |
| Calculator banner | `#FFE6D9` | scalloped bottom edge |
| Outline button fill ("View all") | `#FFF4EE` | `#FF4800` 1.7 pt |
| FAQ / help banner | `#FFF1CF` | none |

### A6. Neutrals

| Role | Hex |
|---|---|
| Titles | `#1A1A1A` (screen and panel titles), `#1C1C1E` (card titles), `#161616` |
| Strong labels | `#2C2D32` |
| Chip and tab labels | `#454040`, `#424144` |
| Body | `#666666` |
| Meta lines | `#605D64`, `#636366` |
| Captions, strike prices | `#909090`, `#999999`, `#8B898D` |
| Placeholder | `#8F8C8C` |
| Outlines | `#DCDCDC` (plan cards, radios), `#D5D5D5` (rows, time pills), `#B0B0B0` (filter chips) |
| Hairlines | `#F0F0F0` (card edge, dividers), `#ECECEC` |
| Grey bands | `#F6F6F6` to `#F8F8F8` (sheet), `#EBEBEB` (review card) |
| Sheet handle | `#D8D2DC` |

### A7. Christmas banner

| Part | Hex |
|---|---|
| Ground | `#12402E` (left) to `#2A5136` (centre) to `#40663C` (right), with a moss speckle texture on the right third (`#416736`, `#466947`) |
| Chip | fill `#385E4A`, 1 pt outline `#708B65`, text and calendar icon `#ECE9BA` |
| Gold bauble | `#F9D25A`, highlight `#F7DF95`, cap and string `#A89039` |
| Red bauble | `#D21820` |
| Sparkles | white dots and one four-point star |

### A8. Privé coin

Body `#FD510F` / `#F64E00`, rim highlight `#FE923B`, emblem `#FFE8C0`, shadow side `#930D02` / `#AA0900`. It is a 3D render; use the raster from `comp-coin-banner.png` rather than redrawing it.

---

## B. Type scale and metrics

### B1. Type scale (DM Sans unless noted; sizes fitted from ink width and height)

| Role | pt | px@390 | Weight | Example |
|---|---|---|---|---|
| Stat numeral | 36 | 35 | 800 | "3%" |
| Coin banner amount | 30 | 29 | 700 | "25" |
| Hero headline (sans part) | 28 | 27 | 400 | "Earn ... Credits as you spend" |
| Serif accent | 28 to 29 | 28 | Libre Baskerville italic 700, tracking -0.035em | "Privé", "Order & Collect" |
| Price, large | 22 | 21 | 700 | "MUR 7,000/yr" on the Black card |
| Price, medium / screen title | 20 | 19 | 700 to 800 | "MUR 7,000", "Confirm Upgrade" |
| Section title / merchant name | 18 | 17.5 | 800 | "Unlock more with Privé", "How it works", "Cyclone Mauritius", "Spa near you" |
| Nav title / large button | 17 | 16.5 | 700 (title), 500 to 600 (button) | "Use Cashback", "Pay bill", "Proceed" |
| Card title / CTA label | 16 | 15.5 | 700 (titles), 600 (CTA) | "Cashback on retail", "Deal reveals", "Continue", "Pay MUR 7,000" |
| In-card button | 15.5 | 15 | 600 | "Book Now" |
| Body large / sub-heading | 14 | 13.5 | 400 body, 700 to 800 headings | "One upgrade, endless rewards", "Bill summary", "Photos" |
| Meta / tab label | 13 | 13 | 400 to 500 | "1.7km • Ebene", "MUR 2,000 for two", "Home", rating "3.9" (700) |
| Eyebrow | 13 | 13 | 700, caps, tracking 0.02em | "UPGRADE SUMMARY" |
| Body / chip / caption | 12 | 11.5 | 400 to 500 (700 for "You save") | "Unlimited, every month", "Dining", "Recommended", "Flat 20% OFF" |
| Badge | 10.5 | 10 | 600 | "0.5% Cashback", "POPULAR" (caps, tracking 0.04em) |
| Small chip | 10 | 10 | 700 | "Instant book" |
| Banner eyebrow | 10 | 10 | 700, caps, tracking 0.22em | "YOU WILL EARN 0.5% CASH BACK" |
| Wordmark kicker | 11 | 11 | 700, caps, tracking 0.4em | "EXCLUSIVE" |
| Tab text | 8 | 8 | 700, caps, tracking 0.08 to 0.12em | "GUARANTEED", "ON PAYMENT" |

Plan-card prices are set wide: "MUR 583" at 13.5 pt with about 0.08em tracking. Line pitch for two-line meta is 21.7 pt at 13 pt type (1.65); body copy in panels is about 17.5 pt pitch at 12 pt (1.45).

Weights were estimated from stem thickness against rendered DM Sans. Regular and semibold text fits 400 and 600 cleanly; panel titles fit 700; screen-level titles and merchant names measure at or above DM Sans 800. On the web use 800 for those.

### B2. Layout metrics

| Metric | pt | px@390 |
|---|---|---|
| Screen side margin | 16 to 20 (cards 16.7, panels 18, CTAs 16 or 20) | 16 to 19 |
| Gap between tiles | 10 | 10 |
| Card inner padding to photo | 8 | 8 |
| Text inset inside a card | 15 from the photo edge (23 from the card edge) | 15 |
| Gap between plan cards | 9 | 9 |

### B3. Radii

| Element | pt | px@390 |
|---|---|---|
| Merchant card (list) | 21 | 20 |
| Merchant card (home carousel) | 16.7 | 16 |
| Photo inside card | 13 to 14 (list), 12 (home) | 13 |
| White panels (summary, how-it-works, booking card) | 16 | 16 |
| Plan selector card | 15.5 | 15 |
| Feature tile | 20 | 19 |
| Stat block, FAQ banner, to-be-paid bar, outline button | 12 | 12 |
| Coin banner | 16 | 16 |
| Black card | 24 | 23 |
| Christmas banner (top corners) | 28 | 27 |
| Bottom sheet (top corners) | 27 | 26 |
| Bill table | 8 | 8 |
| Pills, chips, CTAs, rows, toggle | full (height / 2) | full |

### B4. Shadows

| Element | Recipe |
|---|---|
| Merchant card | 0.67 pt hairline `#F0F0F0` plus a very soft halo: `0 2px 10px rgba(0,0,0,.05)` |
| White panel | `0 4px 16px rgba(0,0,0,.08)` (darker below than above) |
| Selected plan card | orange glow `0 5px 16px rgba(255,78,8,.16)` |
| Toggle | warm soft shadow `0 5px 14px rgba(120,80,40,.22)` |
| Floating switch and home button | `0 6px 18px rgba(0,0,0,.28)` |
| Active yellow thumb | `0 0 0 1px #fff, -3px 3px 7px rgba(0,0,0,.45)` |
| Cashback capsule | `1px 2px 3px rgba(0,0,0,.16)` |
| Booking card | green halo, about `0 0 28px rgba(80,170,120,.28)` |

---

## C. Component inventory

Full CSS for every item is in `components.css`; the essentials are repeated here. All sizes are pt (use as px at phone scale).

### C1. Merchant deal card

Captured in `comp-deal-card.png` and `comp-deal-card-offer.png`.

Anatomy, back to front:

1. **Card**: 369 x 375 pt (list variant), white, radius 21, hairline `#F0F0F0`, soft halo. Padding 8 on top and sides, 20 at the bottom.
2. **Orange base strip**: a `#FF6A30` shape identical to the photo, sitting 5.3 pt lower, so only a thin orange lip shows under the photo and curls up at the bottom corners. In CSS this is exactly `box-shadow: 0 5px 0 #FF6A30` on the photo wrapper.
3. **Photo**: 353 x 227 pt (about 14:9), radius 13 to 14.
4. **Top-left notch** (only when cashback badges are present): a white cut-out 235 x 33 pt flush with the photo's top-left. Its bottom-right corner is convex (radius about 17), and it has two concave "ears" (radius 14 to 16) where it meets the photo's top edge and left edge, so the photo appears to flow around it.
5. **Cashback badges** inside that notch: two capsules, each 109 x 21.7 pt, 4 pt apart, starting 4 pt from the left and 2 pt from the top.
   - Capsule: pale green or pale aqua vertical gradient, drop shadow, 10.5 pt semibold dark-green text.
   - Coin: 20 x 23 pt, inset 4.7 pt from the capsule's left, hanging 3 pt below it.
   - Hanging tab: 72 x 17 pt, starts 18 pt in from the capsule's left, square top, 8 pt bottom corners, green `#57AA45` or teal `#4EA8B9`, white 8 pt bold caps with wide tracking. The tab overlaps the photo by about 8 pt.
6. **Heart**: white outline, 24.7 x 21.3 pt, about 2 pt stroke, 14 pt from the photo's right edge and 18 pt from its top.
7. **Bottom-right notch**: white cut-out 152 x 48 pt flush with the photo's bottom-right. Convex top-left corner radius about 19 to 20; concave ears (radius about 16) above it on the right edge and to its left on the bottom edge.
8. **"Book Now"**: 135 x 32.3 pt pill inside the notch with 8 pt of white on the left, top and right and 7 pt below. Blue-to-violet gradient, white 15.5 pt semibold label.
9. **Body**: title 18 pt / 800 `#1C1C1E`, cap-top 18.7 pt below the strip. Two meta lines 13 pt regular `#605D64`, 21.7 pt pitch. Chip row 17 pt below the last baseline; chips are 21.7 pt tall and fully rounded.
10. **Rating pill**: 54 x 23 pt, `#217C00`, white 12.5 pt bold number plus a star, right-aligned 22.7 pt from the card edge, level with the title.

Variants:

- **Deal strip** (Deals Mode): the thin orange lip is replaced by a 31 pt tall band under the photo with the orange gradient and a white 12 pt label ("Flat 20% OFF"), 15 pt inset. The photo keeps only its top radius; the band takes the bottom radius.
- **Home carousel**: narrower card (270 x 379 pt, radius 16.7, photo radius 12), smaller Book Now (99 x 23.7 pt), no top notch when there are no badges, title 16.5 pt.

```css
.pp-card{width:358px;padding:8px 8px 20px;border-radius:21px;background:#fff;border:1px solid #F0F0F0;box-shadow:0 2px 10px rgba(0,0,0,.05)}
.pp-card__media{position:relative;aspect-ratio:353/227;border-radius:14px;overflow:hidden;box-shadow:0 5px 0 #FF6A30}
.pp-notch{position:absolute;background:#fff}
.pp-notch::before,.pp-notch::after{content:"";position:absolute;width:16px;height:16px}
.pp-notch--cta{right:0;bottom:0;width:152px;height:48px;border-top-left-radius:20px;padding:8px 8px 7px}
.pp-notch--cta::before{right:0;top:-16px;background:radial-gradient(circle at 0 0,rgba(255,255,255,0) 15.5px,#fff 16px)}
.pp-notch--cta::after{left:-16px;bottom:0;background:radial-gradient(circle at 0 0,rgba(255,255,255,0) 15.5px,#fff 16px)}
.pp-notch--badges{left:0;top:0;width:236px;height:33px;border-bottom-right-radius:17px;padding:2px 0 0 4px;display:flex;gap:4px}
.pp-notch--badges::before{right:-16px;top:0;background:radial-gradient(circle at 100% 100%,rgba(255,255,255,0) 15.5px,#fff 16px)}
.pp-notch--badges::after{left:0;bottom:-14px;width:14px;height:14px;background:radial-gradient(circle at 100% 100%,rgba(255,255,255,0) 13.5px,#fff 14px)}
.pp-book{width:135px;height:32px;border-radius:16px;color:#fff;font:600 15.5px/1 "DM Sans";
  background:linear-gradient(90deg,#1D68FF 0%,#2639DE 40%,#2E0FC2 72%,#3100B7 100%)}
.pp-badge{position:relative;height:22px;width:109px;padding-left:26px;border-radius:11px;font:600 10.5px/1 "DM Sans";color:#134526;
  background:linear-gradient(180deg,#E9FBEF,#D6F6D7);box-shadow:1px 2px 3px rgba(0,0,0,.16)}
.pp-badge em{position:absolute;left:18px;right:19px;top:100%;height:17px;border-radius:0 0 8px 8px;background:#57AA45;color:#fff;
  font:700 8px/1 "DM Sans";letter-spacing:.11em}
```

Desktop: for the landing page's hero deal tile scale the whole card 1.5 to 1.6x (about 540 to 570 px wide): photo radius 22, card radius 32, notch 240 x 76, Book Now / Redeem pill 64 px tall with a 22 to 24 px label, title 28 px / 800, badges 34 px tall with 16 px text, tabs 26 px tall with 12 px caps. Keep the orange lip at 8 px. The orange lip under a notched photo is the single most recognisable shape in the app; the hero tile should use it.

### C2. Tier pills

Captured in `comp-tier-pills.png`, `comp-pill-free.png`, `comp-pill-black.png`, `comp-pill-plus.png`.

- Capsule, fully rounded. Seen at three sizes: 54 x 22 pt (plan cards), 60 x 22 (bill row), 77 x 29 (Black card), 101 x 38 (hero). Width is about 2.45 to 2.7x the height.
- Text: italic serif "Privé" immediately followed, with no space, by the bold sans tier name. Both about 0.45x the pill height; the pair spans about 73% of the pill width.
- Fill: a diagonal two-stop gradient plus a soft lighter glow across the top third and a hairline rim. See A3 for stops.

```css
.pp-tier{--h:22px;display:inline-flex;align-items:center;height:var(--h);padding:0 calc(var(--h)*.42);border-radius:999px;color:#fff;
  box-shadow:inset 0 -1px 0 rgba(255,255,255,.28),inset 0 1px 0 rgba(0,0,0,.14)}
.pp-tier i{font:italic 600 calc(var(--h)*.47)/1 "Libre Baskerville",Baskerville,serif;letter-spacing:-.03em}
.pp-tier b{font:800 calc(var(--h)*.45)/1 "DM Sans";letter-spacing:-.02em}
.pp-tier--free{background:radial-gradient(120% 95% at 45% -25%,rgba(125,205,145,.85),rgba(125,205,145,0) 62%),linear-gradient(165deg,#40915F 10%,#1F7148 90%)}
.pp-tier--plus{background:radial-gradient(120% 95% at 40% -25%,rgba(2,165,195,.95),rgba(2,165,195,0) 62%),linear-gradient(165deg,#006FE2 10%,#0044FE 90%)}
.pp-tier--plus i{color:#C4F9FF}
.pp-tier--black{background:radial-gradient(110% 100% at 32% -30%,rgba(150,120,45,.95),rgba(150,120,45,0) 64%),linear-gradient(90deg,#272020,#0E0C18);
  box-shadow:inset 0 0 0 1px rgba(253,224,156,.5)}
.pp-tier--black b{background:linear-gradient(180deg,#FFE3A0,#FDD77C);-webkit-background-clip:text;color:transparent}
```

Desktop: 34 to 40 px tall on pricing cards, 48 to 56 px as a hero badge. The landing page renames the free tier "Starter": there is no raster for that, so build "Privé**Starter**" with the green recipe.

A second wordmark style exists on the booking sheet: flat text "Privé" in bold blue sans (`#0248F6`) + "Free" in bold italic orange (`#FF5410`), 18 pt, with "EXCLUSIVE" below in 11 pt blue caps at 0.4em tracking. It is inconsistent with the pills; prefer the pills.

### C3. Plan selector cards

Captured in `comp-plan-cards.png`, `comp-plan-cards-yearly.png`.

- Three equal cards in a row: 114.5 x 110.5 pt each, 9 pt apart, white, radius 15.5.
- Unselected: 0.7 pt `#DCDCDC` outline. Selected: 1 pt `#FF4E08` outline plus an orange glow.
- Top-left flag: 10.5 pt semibold caps, tracked; "POPULAR" in orange, "OFFER" in blue. Top-right radio: 17 pt ring (1.7 pt stroke, `#DCDCDC`); selected is an orange ring with an 8 pt orange dot.
- Tier pill 54 x 22 pt under the flag.
- Price: 13.5 pt regular, 0.08em tracking, gradient text in the tier colour; unit "/mo" or "/yr" in 10 pt `#909090`.
- Struck former price: 12 pt `#909090`. The free card shows "FREE" and "Current Plan" in the same two slots.

Desktop: scale 1.8 to 2x (about 210 to 230 px wide, radius 28) or re-flow into taller pricing cards that keep the flag, pill, gradient price and struck price in that order.

### C4. Big cashback stat block ("3% 6x")

Captured in `comp-stat-block.png`, `comp-stat-block-plus.png`.

- Panel 366 x 88 pt, `#FFF7EE`, radius 12, no border.
- Left: numeral 36 pt / 800 in `#FF4E08` ("0.5%", "1.5%", "3%"), with a multiplier badge at its top-right like a superscript: 29 x 22 pt orange pill, white 13.5 pt bold ("1x", "3x", "6x").
- Right: title 16 pt / 700 `#1A1A1A` ("Cashback on retail"), body 12 pt / 500 `#666666` on a 17.5 pt pitch.

```css
.pp-stat{display:flex;align-items:center;gap:13px;min-height:85px;padding:12px 17px;border-radius:12px;background:#FFF7EE}
.pp-stat__num{position:relative;font:800 35px/1 "DM Sans";color:#FF4E08;padding-right:31px}
.pp-stat__num sup{position:absolute;right:0;top:-3px;height:22px;min-width:28px;padding:0 6px;border-radius:11px;background:#FF4E08;color:#fff;font:700 13.5px/1 "DM Sans"}
```

Desktop: numerals 72 to 96 px, badge 40 to 48 px tall with 24 px text, panel radius 20 to 24.

### C5. Feature tiles

- 178 x 127 pt, `#FFF7EE`, radius 20, two per row with a 10 pt gap; padding 16.
- White icon disc 36 pt with an orange line icon (eye, check; 2 pt stroke).
- Title 16 pt / 700, 23 pt below the disc; optional body 12 pt / 500 `#666666`.

Desktop: 1.4 to 1.6x; keep the disc-over-cream look and the generous radius.

### C6. Primary orange pill CTA

- Full-width pill. Heights seen: 54 pt (Pay, Proceed to pay, View all plans), 48 pt (Continue), 46 pt (Book Now, Pay bill), 45 pt (Proceed). Radius is always height / 2.
- Fill `#FF4800`, white label 16 pt semibold (17 to 18 pt medium on the 46 pt buttons). No shadow, no gradient.
- Sits in a dock with a peach glow above it on warm screens.
- Outline twin: white fill, 1 pt orange stroke, orange label ("Book table").
- Disabled: `#FE956B` (still orange) or `#D1D1D6` (neutral).

```css
.pp-cta{height:52px;border-radius:26px;background:#FF4800;color:#fff;font:600 16px/1 "DM Sans"}
.pp-cta--outline{background:#fff;color:#FF4800;box-shadow:inset 0 0 0 1px #FF4800}
```

Desktop: 60 to 64 px tall, 19 to 20 px label, still fully rounded and flat.

### C7. Bill summary and coin banner

Captured in `comp-coin-banner.png` (transparent corners) and `screen-bill-summary-coin*.png`.

Coin banner:

- 370 x 155 pt, radius 16, vertical orange-red to purple gradient with a hot orange flare at the top-centre and two blurred coins bleeding off the top-left and bottom edges.
- Eyebrow pill at 15 pt from the left, 11 pt from the top: 238 x 20 pt, maroon `#821A01` fill, 1 pt white outline, white 10 pt bold caps at 0.22em tracking.
- Amount line: "25" in 30 pt bold cream `#FFF0CE`, then "Privé" (serif italic, 17 pt, white) + "Credits" (DM Sans light 300, 17 pt, white, tight).
- Rate line: "1 PrivéCredit = MUR 1", 12 pt, cream, same serif + light sans pairing.
- Coin: about 112 pt, right-aligned, tilted, with rays behind it.

```css
.pp-coinbanner{height:150px;border-radius:16px;overflow:hidden;color:#fff;
  background:radial-gradient(60% 34% at 50% 0,#F3470D 0,rgba(243,71,13,0) 100%),
             linear-gradient(180deg,#DA5A38 0%,#BC4744 26%,#A4475C 48%,#8C4774 70%,#70468F 100%)}
.pp-coinbanner__eyebrow{height:19px;padding:0 7px;border-radius:10px;background:#821A01;box-shadow:inset 0 0 0 1px #fff;
  font:700 9.6px/1 "DM Sans";letter-spacing:.22em;text-transform:uppercase}
```

Bill summary rows: 368 x 66 pt pills (radius 33), white, 1 pt `#D5D5D5` outline, leading tier pill or coin, title 16 pt / 700 `#2C2D32`, sub-line 14 pt / 400, trailing 17 pt radio. Bill table: see A5; rows 41 pt tall, 11.5 pt text, last row "To be paid" 14 pt / 700.

Desktop: the banner is the best ready-made hero image for "you get credits back". Use the raster up to about 555 px wide at 2x density, or rebuild at 1.5 to 2x with the coin cut from the raster.

### C8. Floating mode switch

Captured in `comp-mode-switch.png`, `comp-mode-switch-deals.png` (transparent surround).

- Home button: 45 pt circle, charcoal `#212225`, 1.6 pt gold ring `#B3A660`, 3D orange house icon.
- Track: 226 x 54 pt white pill, strong drop shadow, floating over content about 26 pt above the bottom edge.
- Two segments, each 12.5 pt bold `#1E0B04`; "Deals Mode" carries a dark ticket icon with a "%".
- Active segment: 104 x 42 pt yellow gradient pill with a 1 pt white rim and a dark shadow to the lower left, label `#281608`.

```css
.pp-switch__track{height:52px;padding:6px;border-radius:26px;background:#fff;box-shadow:0 6px 18px rgba(0,0,0,.28);font:700 12.5px/1 "DM Sans";color:#1E0B04}
.pp-switch__track .is-on{height:40px;border-radius:20px;color:#281608;box-shadow:0 0 0 1px #fff,-3px 3px 7px rgba(0,0,0,.45);
  background:linear-gradient(135deg,rgba(255,255,255,0) 55%,rgba(255,224,150,.75) 100%),linear-gradient(180deg,#FFD900 0%,#FFC500 55%,#FFB000 100%)}
```

Desktop: 1.3 to 1.5x. The yellow is used nowhere else in the app, so on the landing page reserve it for a "Deals / Drops" accent only.

### C9. Monthly / Yearly toggle with "Save 33%"

Captured in `comp-billing-toggle.png`.

- Track 219 x 40 pt, `#0E0C18`, radius 20, warm soft shadow.
- Selected thumb: white pill 87 x 34 pt, 3 pt inset, label 14 pt medium `#1A1A1A`.
- Unselected label: 14 pt medium gold `#FFC53D`.
- "Save 33%" pill: 69 x 28 pt, orange-to-peach gradient, white 13.5 pt medium, sits inside the track after "Yearly".

```css
.pp-toggle{height:39px;padding:3px;border-radius:20px;background:#0E0C18;box-shadow:0 5px 14px rgba(120,80,40,.22);font:500 14px/1 "DM Sans";color:#FFC53D}
.pp-toggle .is-on{height:33px;padding:0 12px;border-radius:17px;background:#fff;color:#1A1A1A}
.pp-toggle__save{height:27px;padding:0 6px;border-radius:14px;color:#fff;background:linear-gradient(100deg,#FF4800 0%,#FF4800 30%,#FF7235 60%,#FFAA7C 100%)}
```

Desktop: 52 to 56 px tall, 18 px labels. The dark track with gold text and an orange "Save" pill is a strong fit for a "50% off, founding members" label.

### C10. Booking tier rows

Captured in `comp-booking-tiers.png`.

- One stacked block 364 pt wide, radius about 15, soft shadow.
- Row 1, white, 61 pt: "Regular table reservation" 16 pt medium `#424144`, selected orange radio. It has its own rounded bottom corners and overlaps the row below.
- Row 2, Plus, 77 pt: blue gradient (pale periwinkle left to royal blue right). "1.5% cashback with Plus" 13.5 pt medium white, then "Upgrade & Apply →" 12.5 pt medium white. White ring radio (18 pt, 1.6 pt stroke).
- Row 3, Black, 70 pt: charcoal-to-bronze gradient. Same text; the "Upgrade & Apply →" link is orange `#FF4800`.

```css
.pp-tiers__plus{background:linear-gradient(90deg,#80A1FF 0%,#406ADF 50%,#0134C0 100%);color:#fff}
.pp-tiers__black{background:linear-gradient(90deg,#211B1B 0%,#40331F 45%,#675025 100%);color:#fff}
.pp-tiers__black a{color:#FF4800}
```

Desktop: these two gradients are the best source for Plus and Black pricing-card backgrounds in the pre-sale fold (blue card, black-bronze card), with the brown Black card gradient as an alternative for Black.

### C11. Christmas "specials" banner

Captured in `comp-xmas-banner.png` (only the top 53 pt is visible in the capture).

- Full-bleed dark green block with 28 pt top corners, moss speckle on the right, a few white dots and a four-point sparkle.
- Baubles hang from thin gold strings at both ends: red on the left, gold on the right, each with a gold cap, both cropped by the banner edge.
- Centre chip: 42 pt tall pill, slightly lighter green fill, 1 pt sage outline, calendar line icon, "Christmas Eve & Day specials" in 12.5 pt semibold pale gold.

```css
.pp-xmas{height:96px;border-radius:28px;overflow:hidden;background:
  radial-gradient(40% 120% at 100% 30%,rgba(110,140,60,.55),rgba(110,140,60,0) 70%),linear-gradient(90deg,#12402E 0%,#2A5136 50%,#40663C 100%)}
.pp-xmas__chip{height:42px;padding:0 15px;border-radius:21px;background:rgba(56,94,74,.92);box-shadow:inset 0 0 0 1px #708B65;color:#ECE9BA;font:600 12.5px/1 "DM Sans"}
```

Desktop: this is the app's own Christmas language, so the landing page's festive layer should be dark green + gold + one red accent with hanging baubles, sitting alongside the orange brand colour, not replacing it.

### C12. Supporting pieces (brief)

| Piece | Spec |
|---|---|
| Filter chip | 25 pt tall pill, 1 pt `#B0B0B0` outline, 12 pt `#454040` label with a 14 pt line icon; selected: `#FF4800` fill, white label; 8 pt gaps |
| Search bar | 267 x 44 pt white pill, 11.5 pt placeholder `#8F8C8C` |
| Credits pill (home) | translucent dark maroon pill (about `rgba(70,25,25,.6)`), coin overlapping the top, white "0" and "Privé credits" 10 pt |
| Category tabs (home) | 3D emoji-like icons above 13 pt labels; active label bold with a 3 pt orange underline |
| Text tabs (merchant) | 12 pt medium, active orange with a 3 pt orange underline (rounded ends), 1 pt peach rule `#FFD1BF` |
| Selector pill | 43 pt tall, `#FFE3D9` fill, 1 pt orange outline, 14 pt medium orange label with chevron |
| Time pill | 111 x 59 pt, white with `#D5D5D5` outline, 14 pt `#666666`; selected as selector pill |
| "You save" pill | 134 x 24 pt, `#EBFAF0`, 12 pt bold `#15803D` |
| FAQ / help banner | 370 x 58 to 62 pt, `#FFF1CF`, radius 12, 12 pt dark question + orange link, chevron or amber info ring at right |
| How-it-works list | orange 8 pt bullets joined by a thin peach line `#FFD9C7`, 12 pt `#666666` text |
| Sticky pay bar | peach glow, centred line "Earn 0.5% cashback on bill payment" (about 14 pt, blue highlight), outline "Book table" + solid "Pay bill" 46 pt pills, 6x coins peeking in from both edges (`comp-paybar.png`) |
| Photo mosaic | one 244 pt square + five 118 pt squares, 8 pt gaps, radius 16, "+9" overlay on the last (`comp-gallery-grid.png`) |

---

## D. Fonts

### Sans: DM Sans (confirmed)

- Thirty-nine text strings were measured in the captures (ink width and height) and compared with eight candidates rendered in Chromium. Mean error in the width-to-height ratio: **DM Sans 0.58%**; Manrope 1.8%, Figtree 1.8%, Inter 2.0%, Poppins 2.4%, Plus Jakarta Sans 2.4%, Outfit 3.1%, Urbanist 6.7%.
- With DM Sans, the size derived from ink height and the size derived from ink width agree to within 0.2 pt on almost every string, and they land on whole point sizes. That only happens with the right font.
- Visual tells agree: single-storey "g", straight-tailed "y", round geometric "o/e/c", flat-cut "t", wide oval zeros.
- Weights in use: 300 (only "Credits" in the coin banner), 400, 500, 600, 700, 800.

Web: `DM Sans` from Google Fonts, weights 400;500;600;700;800 (add 300 only if the coin banner lock-up is rebuilt).

### Serif accent: Libre Baskerville, bold italic (confirmed against 12 candidates)

- Compared by rendering "Order & Collect" and "Privé" in Playfair Display, Libre Baskerville, DM Serif Display, DM Serif Text, Instrument Serif, Lora, Bodoni Moda, Source Serif 4, PT Serif, Newsreader, Libre Caslon Text and Crimson Pro.
- Only Libre Baskerville reproduces the capture: the double-loop Baskerville ampersand, the ball terminal on "r" and "C", the curled entry stroke on "v", and the wide, low-contrast letterforms. Playfair is the nearest alternative but its ampersand, its narrower "o" and its much higher contrast do not match.
- Proportion check ("Order" width / "Collect" width): capture 0.914; Libre Baskerville 0.89 to 0.90; Playfair 0.875 to 0.887; DM Serif Display 0.847.
- Fit: 28 to 29 pt, weight 600 to 700, tracking about -0.035em at 700 (or -0.02em at 600).
- Caveat: the app could equally be using iOS's built-in Baskerville Bold Italic, which is the same design lineage. For the web, Libre Baskerville is the available match. Its bold italic exists only in the newer variable release (italic 400 to 700); if a static build without bold italic is loaded, the browser will fake the bold. Load the italic axis with weights 600 and 700 explicitly.

Usage rule seen in the app: the serif is only ever used for the word "Privé" (inside pills, "Earn *Privé* Credits", "*Privé*Credits") and for one editorial heading ("*Order & Collect*", with the rose-to-purple gradient). Everything else is DM Sans. On the landing page keep it to "Privé" and at most one or two display words per fold.

```css
font-family:"Libre Baskerville",Baskerville,"Times New Roman",serif;font-style:italic;font-weight:700;letter-spacing:-.035em;
```

---

## E. Showcase crops

Directory: `<scratch>/assets/app/`. Every file is listed with width, height, content and supported message in `manifest.json` there.

`3c869171-image.png` was not cropped, resized or reused in any form.

### Screens (780 px wide; full = 780 x 1696, `-nostatus` = 780 x 1576)

| Slug | Source | Shows | Best supports |
|---|---|---|---|
| `home-wellness` | 197967a2 | Gradient header, search, credits pill, category tabs, merchant cards | book tables |
| `upgrade-black` | 5a28c1f3 | Privé Black card, upgrade summary, Pay CTA | membership tiers |
| `plans-yearly-free` | 8a78eb7c | Plans, yearly, Free selected, 0.5% 1x | membership tiers |
| `use-cashback` | 3a7f39ef | Filter chips, Cyclone Mauritius card, mode switch | cashback on receipts |
| `earn-credits` | 037e41db | Green hero "Earn Privé Credits as you spend", how it works, Christmas banner | cashback on receipts |
| `deals-mode` | 1e8c26ea | Banditos card with "Flat 20% OFF" strip, mode switch | deals |
| `plans-monthly-black` | ea6685c5 | Plans, monthly, Black selected, 3% 6x | membership tiers |
| `plans-monthly-plus` | 869007db | Plans, monthly, Plus selected, 1.5% 3x | membership tiers |
| `pay-method` | 8d97c68d | Select payment method (mostly empty) | pay in app |
| `bill-summary-coin` | 9db16a9f | Coin banner, bill rows, Proceed to pay | pay in app |
| `booking-details` | 4be61dfe | Booking card, bill details, Book Now | book tables |
| `booking-sheet-tiers` | ddee157e | Booking sheet with time pills and tier rows | book tables |
| `merchant-gallery` | ddcdca7a | Photo mosaic, review scores, pay bar | pay in app |
| `merchant-amenities` | cf16aa32 | Amenities, help banner, explore cards, pay bar | book tables |
| `merchant-offers` | 2ba7bfa0 | Savings banner, "Order & Collect" list, pay bar | pay in app |

Each slug exists as `screen-<slug>.png` and `screen-<slug>-nostatus.png`. One extra: `screen-merchant-gallery-safe.png` (780 x 1254), cut above the review cards.

### Component crops (source resolution, 3 px per pt)

| File | Size | Notes |
|---|---|---|
| `comp-coin-banner.png` | 1110 x 465 | transparent rounded corners |
| `comp-deal-card.png` | 1154 x 1174 | Cyclone Mauritius card on white, with its halo; no people |
| `comp-deal-card-offer.png` | 1154 x 1252 | Banditos card with the "Flat 20% OFF" strip; two small incidental people in the photo |
| `comp-tier-pills.png` | 563 x 70 | three pills re-spaced on transparency; small, so rebuild in CSS above about 1.3x |
| `comp-pill-free.png`, `comp-pill-black.png`, `comp-pill-plus.png` | 305 x 115, 232 x 88, 181 x 69 | largest single instances, transparent surround |
| `comp-mode-switch.png`, `comp-mode-switch-deals.png` | 842 x 180 | transparent surround, shadow not included |
| `comp-xmas-banner.png` | 1206 x 159 | top strip only, transparent top corners |
| `comp-plan-cards.png`, `comp-plan-cards-yearly.png` | 1146 x 374 | on the cream ground |
| `comp-stat-block.png`, `comp-stat-block-plus.png` | 1098 x 264 | transparent corners |
| `comp-billing-toggle.png` | 746 x 210 | on the cream ground with its shadow |
| `comp-black-card.png` | 1086 x 528 | transparent corners |
| `comp-booking-tiers.png` | 1092 x 624 | transparent corners |
| `comp-cashback-badges.png` | 716 x 138 | a sliver of photo shows under the tabs |
| `comp-gallery-grid.png` | 1146 x 1138 | food mosaic |
| `comp-earn-hero.png` | 1206 x 766 | green hero with back button |
| `comp-booking-card.png` | 1014 x 540 | white card with green glow |
| `comp-paybar.png` | 1206 x 298 | sticky Book table / Pay bill bar |

### Things to know before using the crops

- **Prices in the captures contradict the pre-sale copy.** The app shows Black at MUR 7,000/yr struck from 9,000 and Plus at MUR 4,000/yr struck from 6,000, plus monthly prices (583, 333). The landing fold says 14,000 and 8,000. Avoid `upgrade-black`, `plans-*`, `comp-plan-cards*` and `comp-black-card` anywhere a visitor can read the numbers, or rebuild those components in CSS with the landing prices.
- **The free tier is called "PrivéFree" in every capture**; the landing page calls it "Starter".
- **Reviewer names** (first name + initial) appear in the review cards at the bottom of `screen-merchant-gallery*.png`. Use the `-safe` variant, or keep that band covered.
- **People in merchant photos**: two small figures in the Banditos photo (`deals-mode`, `comp-deal-card-offer`, and the edge of `merchant-amenities`); a diner's hand and arm in the gallery mosaic.
- **Stray lemon glyphs** (an in-app floating animation caught mid-frame) sit on `home-wellness` (credits pill and above the second card), `earn-credits` (how-it-works card) and `merchant-amenities`. Small, but visible if a screen is shown large.
- **No capture shows curated events or the receipt-upload flow.** The receipt message exists only as copy ("Upload any receipt from outlets on the app") in the stat block.
- `pay-method` is a near-empty white screen and `booking-sheet-tiers` has a black backdrop behind a dimmed card at the top; neither is a good lead image.

---

## F. Parallax showcase: five strongest screens

Chosen for colour range, legibility at small size and absence of the problems listed above. Use the `-nostatus` files inside a device frame.

| Order | File | Role in the composition | Caption (5 words max) |
|---|---|---|---|
| 1 | `screen-bill-summary-coin-nostatus.png` | Front and centre. The purple-orange coin banner reads from across the room and says "credits" without help | **Pay in app, earn credits** |
| 2 | `screen-deals-mode-nostatus.png` | Left, slightly behind. Photo card, orange "Flat 20% OFF" strip, yellow switch | **Reveal deals near you** |
| 3 | `screen-home-wellness-nostatus.png` | Right, slightly behind. Lilac-to-coral header and category icons give the set its only cool colours | **Dining, shopping, wellness** |
| 4 | `screen-booking-sheet-tiers-nostatus.png` | Far left or back layer. Blue and black-gold rows add depth and preview the tiers | **Table booked in seconds** |
| 5 | `screen-earn-credits-nostatus.png` | Far right or back layer. Green hero plus the Christmas banner at the bottom ties to the season | **Cashback on every bill** |

Floating overlays that work well between the phones (they are already cut out): `comp-coin-banner.png`, `comp-stat-block.png` (for the receipts line: **Snap a receipt, get cashback**), `comp-mode-switch-deals.png`, `comp-tier-pills.png`, `comp-xmas-banner.png`.

Alternates: `screen-use-cashback-nostatus.png` (same layout as deals-mode but no people in the photo and no deal strip), `screen-merchant-gallery-safe.png` (food imagery), `screen-booking-details-nostatus.png` (calm, white).

For "curated events" there is no screen. Options are to show the Christmas banner strip with the food mosaic as a stand-in, to build an events tile in CSS from the banner recipe (C11), or to ask the client for an events capture.
