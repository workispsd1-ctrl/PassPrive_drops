# PassPrivé "Privé Drops" soft-launch landing page: design brief

`<S>` = <scratch>

## 0. The job, in the client's words

PassPrivé (Mauritius) is a lifestyle savings app: discover outlets, book, pay in the app, redeem deals, earn cashback as Privé Credits. Before the app launches they run a soft launch: deals are rolled out one by one ("Drops"). The page is NOT a boring waitlist page: it is the actual trial run for redeeming deals.

Client quotes that set the bar:
- "the number one everyday savings app of Mauritius"
- "very, very strong Christmas flavor"
- "Less text, more imagery" (rule for the whole page)
- "The design language should be similar to the one provided in the corporate website. It should tie back with the screenshots of the app."
- "The deal reveal consumer journey should be extremely smooth." "one, two, three kind of prompting"
- "We need to be creating one of the world's best pre-launch pages. We cannot screw this."

One offer, one audience, one primary action: **Redeem deal** (a consumer in Mauritius, on a phone, arriving from WhatsApp / Instagram).

## 1. Source material (read what your task needs; these are long)

| File | What it holds |
|---|---|
| `<S>/brief/dc-authoring.md` | HOW to write artboard files (format rules, verified snippets, local preview). Read fully before writing any file. |
| `<S>/blobs/assets.md` | The ONLY images you may use, with URLs, contents, caveats. |
| `<S>/research/corp-design-system.md` | Corporate site design system (business.passprive.com): tokens section 1, type 2, component recipes 3 (header 3.1, chips 3.4, category pills 3.5, hero h1 3.6, CTA pair 3.8, dashed stat chips 3.9, audience cards 3.10, launch modal 3.14, footer 3.15, reusable tier cards / form / modal 3.16), logo 4, motion 6, mobile 7, do/don't 8. |
| `<S>/site2/*.png` | Screenshots of the corporate site (home-fold.png, home-full-half.png, consumers-full-half.png, home-mobile-full.png ...). LOOK at home-fold.png and consumers-full-half.png. |
| `<S>/research/app-design-system.md` | App design system from 16 iOS captures: colours A, type B, components C (merchant deal card C1, tier pills C2, plan cards C3, stat block C4, orange pill CTA C6, coin banner C7, mode switch C8, Christmas banner C11), fonts D. |
| `<S>/assets/app/*.png` | Crops of the app (screen-*.png, comp-*.png). LOOK at comp-deal-card.png, comp-tier-pills.png, comp-xmas-banner.png, comp-coin-banner.png, screen-use-cashback-nostatus.png. Never use files whose name contains 3c869171. |
| `<S>/research/app-demo/` | CSS rebuild of the app components (components.css, tokens.css, demo.html, demo.png). |
| `<S>/research/copy-deck.md` | All copy with picks. Section 14 lists open client decisions. |
| `<S>/research/flow-spec.md` | The redeem flow screen by screen (section 1), merchant validation (2), pre-sale (3), merchant form (4), guardrails (5). |
| `<S>/research/merchant-cocochill.md` | The venue: facts, brand, what its photos look like. |
| `<S>/research/xmas-art-direction.md` + `<S>/research/xmas/` | Christmas in Mauritius, three routes with rendered boards (route-a-flamboyant-noon.png, route-b-banane-night.png, route-c-served-cold.png), the motif kit (motif-kit.png, motif-kit.html, kit.css, kit.js, defs.svg, glyph-paths.txt): keyhole baubles, gift tag, ticket, ribbon, fairy-light garland, flamboyant flower/canopy, wrapping paper, advent doors, bursts, step baubles. Real SVG/CSS you can lift. |

## 2. Decisions already made (do not reopen)

**Names and words**
- Brand in running copy: `PassPrivé`. Programme: `Privé Drops`; the deals are `Drop 01`, `Drop 02`... A drop lands, is live, is gone.
- People who redeem are `early members`. People who pre-buy a tier are `founding members`.
- Merchant: `CocoChill` (the venue's own spelling), `Pointe aux Canonniers, Grand Baie`. Descriptor: `Restaurant · pool · Grand Baie`.
- Sentence case everywhere. Amounts as `MUR 4,000`. Unknown facts are bracketed placeholders, e.g. `[END DATE]`, `[CODES LEFT]`: never invent dates, counts, ratings, testimonials or partner names.
- NO alcohol cues in words or pictures (it is illegal to advertise in Mauritius): "mocktail" only, no "cocktail", "bar", "cheers" imagery, wine glasses, bottles.
- Kreol touches, at most three on the page: `Zwaye Nwel` (Merry Christmas), `Alavot` (cheers, as a word on the code reveal), `Bonn ane`.

**Hero copy (fold 1, left)**
- Flag chip (corporate "#1 Savings App" chip pattern): `The #1 everyday savings app of Mauritius`
- H1 line 1 (DM Sans 800, ink): `The app lands soon.`
- H1 line 2 (Libre Baskerville bold italic, gradient): `The deals start now.`
- Sub (one sentence): `PassPrivé opens with Privé Drops: one deal at a time, for early members only. Redeem the first and you're in.`
- "Coming with the app" teaser, pictures/icons + one or two words each: `Deals · Cashback · Table booking · Pay in app · Events`
- Christmas campaign line (serif italic accent, ribbon or kicker): `Christmas, one drop at a time.`
- Announcement ribbon above the nav: `Zwaye Nwel · Drop 01 is live · early members only`
- Nav: logo · `Drops` · `Membership` · `The app` · `For merchants` · button `Redeem deal` (anchors to the tile). No second button in the left column; at most a quiet text link `How it works`.

**Deal tile (fold 1, right, about 40% of the fold): the single most important object on the page**
- Chips: `Drop 01` · `Live now` · `Early members only`
- Huge photo (PRIMARY: the lemon cooler + club sandwich picture; see assets.md). "big photograph, very, very inviting".
- Merchant strip in blue ("superb branding of the restaurant, maybe in a blue colour strip"): `CocoChill` large, `Restaurant · pool · Grand Baie` small. Use a PassPrivé blue (the app's Book Now gradient `#1D68FF → #3100B7`, or corporate `#0031d3`), so the tile reads as an app card.
- Deal headline, "very, very bold and large": `Free mocktail` / `with every plate` (the corporate two-part pattern: sans 800, then orange serif italic).
- Supporting line: `Order any plate, show your code, and the mocktail is on the house.`
- Small chip: `1 plate + 1 mocktail` (the client's "1+1" idea, said unambiguously).
- Terms line: `Until [END DATE] · dine-in · one code per number · Terms`
- Button: `Redeem deal`. Under it: `30 seconds. Just your mobile number.`
- Proof line, real numbers only: `[CODES LEFT] of [CODES TOTAL] codes left`
- It must tie back to the app's merchant card (app-design-system.md C1): notched photo corners, the thin orange lip under the photo, coin badges, pill CTA sitting in the notch. Scale it up 1.5x to 1.6x for desktop.

**The redeem flow happens INSIDE the tile ("the tile is the ticket")**
No popup, no page change, no `position:fixed`: the tile's lower part turns into each step while the photo and deal headline stay on top (compact). States (prop `initialStep`, same ids for every designer): `deal` → `phone` → `otp` → `code`, plus `venue` (big code to show staff), `used`, `soldout`.
- A persistent 1-2-3 rail, visible small on the `deal` state too: `1 Your number` · `2 SMS code` · `3 Show at CocoChill`. Current step filled orange, done steps ticked.
- `phone`: title `Your number is your membership`. Label `Mobile number`, fixed `+230` chip, placeholder `5XXX XXXX` (8 digits, auto-spaced 4+4). Helper: `We'll text a 6-digit code to check it's you. One mocktail code per number.` ONE unticked required checkbox (client's instruction): `I'm 18 or over and agree to the Terms and Privacy Notice. PassPrivé may text or WhatsApp me about this Drop, new Drops and the app launch. I can opt out anytime.` Expander link `How we use your number`. Button `Send my code` (always enabled; inline errors: `Mobile numbers have 8 digits.` / `Check the number. Mauritius mobiles start with 5.` / `Tick the box to become an early member and get your code.`). Reassurance: `No spam. We never sell your number.`
- `otp`: title `Enter the 6-digit code`, sub `Sent by SMS to +230 5XXX XX45 · Change number`. Six cells (one real input drawn as six cells, or six inputs: must accept typing and paste, numeric keypad, auto-advance, auto-submit on the 6th digit). `Resend code in 0:30` then link `Resend code`. Button `Reveal my code`. In this prototype ANY six digits verify. Error state copy: `That code doesn't match. 4 tries left.`
- `code` (the reward moment, the one place Christmas goes all out: unwrap, ribbon, gift tag, a few petals): eyebrow `You're in · early member`, title `Alavot. Here's your mocktail code.`, the code `COCO 482 917` very large on a gift tag / ticket (tabular digits, tap to copy → `Copied`), status chip `Not used yet`, `Valid until [END DATE] · Closed Tuesdays · One visit per code`, `We've texted it to +230 5XXX XX45.`, at the venue 1-2-3: `Order your plates` · `Show this code` · `Staff enter it. Mocktail's free.`, actions `Show at venue` · `Directions` · `Share on WhatsApp` (`Each friend needs their own code.`), quiet bridge `Founding members save 50%. See founding prices` (anchors to `#membership`).
- `venue`: full-tile, high-contrast "hand the phone to staff" view: PassPrivé mark, `CocoChill · Free mocktail with every plate`, the code at 64 to 72 px, `Valid until [END DATE]`, status chip, close.
- `used`: code greyed with a tick, `Validated at CocoChill. Enjoy.` then `Drop 02 lands [DATE]. You'll hear first.`
- `soldout`: stamp `All [CODES TOTAL] codes claimed`, button `Tell me first`, line `Drop 02 lands [DATE]. Early members hear first.`
- Restart affordance for the prototype: a quiet `Start over` text link on the `code` state.

**Fold 2: founding membership pre-sale** (`#membership`)
- Eyebrow chip `Founding membership · pre-sale`. Headline `50% off.` + serif italic `100% back in Privé Credits.` Sub: `Whatever you pay today comes back as Privé Credits when the app launches. 1 credit = MUR 1.`
- Three tier cards with the app's tier pills (green PrivéStarter, blue PrivéPlus, black-and-gold PrivéBlack; italic serif "Privé"):
  - **Privé Starter**: `MUR 100`. `Pay MUR 100 today, get 100 Privé Credits back`. `10 deal reveals a month`, `0.5% cashback`, `Every Privé Drop before launch`. Button `Get Starter · MUR 100`.
  - **Privé Plus**: was `MUR 8,000`, now `MUR 4,000/yr`, tag `50% off`. `Pay MUR 4,000 today, get 4,000 Privé Credits back`. `50 deal reveals a month`, `1.5% cashback (3x)`, `Every Privé Drop before launch`. Tag `Coming soon with the app`. Button `Get Plus · MUR 4,000`.
  - **Privé Black** (featured, dark, gold): was `MUR 14,000`, now `MUR 7,000/yr`, tag `50% off`. `Pay MUR 7,000 today, get 7,000 Privé Credits back`. `Unlimited deal reveals`, `3% cashback (6x)`, `Members-only curated events`, `Bottomless mocktails at selected restaurants`, `1+1 offers: buy one, get one`, `Priority support`. Tag `Coming soon with the app`. Label `Most perks`. Button `Get Black · MUR 7,000`.
- Reassurance line: `Your 12 months start the day the app launches, not today.` Payment line `Pay with [PAYMENT METHODS]`.
- The coin (coin.png) is the picture for "credits back".

**Statement (word-by-word scroll reveal):** `Mauritius goes out.` / `PassPrivé pays you back.`

**Fold 3: the app, in pictures, with a parallax feel** (`#app`): headline `And that's just` + serif italic `the first drop.` Kicker `Discover · Book · Pay · Repeat`. Phone frames with real screens at different depths, captions of at most five words: `Snap a receipt, get cashback` · `Reveal deals near you` · `Pay the bill in app` · `Events for members only` · `Book tables, skip the call`. Floating chip `1 credit = MUR 1`.

**Fold 4: partners teaser:** headline `Squint.` + serif italic `You know a few of these.` Sub `Our corporate partners, revealed when the app launches.` Blurred logo tiles (placeholders the client will swap for real logos under the same blur; category labels like `Telecom`, `Payments`, `Bank`, `Insurance`; never draw a real company's logo or name).

**FAQ** (six, collapsed accordion) and **merchant close** (`#merchants`): `Want to be` + serif italic `the next drop?`, one line, short form (Business name, Your name, Mobile number +230, Type of business, Town or area), button `I'm interested`, success `Thanks. We'll call you within [SLA].`

**Footer**: near-black `#080808`, white logo, `Discover · Book · Pay · Repeat`, `Zwaye Nwel from all of us at PassPrivé.`, `Terms · Privacy Notice · Drop terms · © 2026 PassPrivé`.

## 3. Design system (must feel native to BOTH the corporate site and the app)

- **Fonts**: DM Sans (400 to 900) + Libre Baskerville bold italic for accent words only. Nothing else.
- **The heading pattern** (the brand's signature, use it for every section heading): a DM Sans 800 line in ink followed by a Libre Baskerville bold italic line or word in orange or the gradient.
- **Colours**: orange `#ff4e08` (hover/dark `#e24400`, light `#ffa582`), blue `#0031d3`, ink `#2c2842`, muted `#5f5b70`, navy `#0e192d` / `#14223d` / `#1b2b4a`, warm peach ground `#fff7f3`, wash `#ffefe9`, hairline `#e0baaa`, footer `#080808`. App: orange `#FF4800`, lip `#FF6A30`, Book Now gradient `#1D68FF → #2639DE → #2E0FC2 → #3100B7`, tier pills Free/Starter `#40915F → #1F7148`, Plus `#006FE2 → #0044FE`, Black `#272020 → #0E0C18` with gold text `#FDD77C → #FFE3A0`.
- **Gradients**: CTA `linear-gradient(127.96deg,#ff4e08 7.59%,#0031d3 116.61%)`; hero serif text `linear-gradient(-61.917deg,#0031d3 17.764%,#ff4e08 42.692%)`; orange card `linear-gradient(#ffa582,#ff4800)`; blue card `linear-gradient(#06549e,#6bb7eb)`; navy panel `radial-gradient(120% 90% at 50% -10%, rgba(255,78,8,.18), transparent 60%), linear-gradient(#14223d,#0e192d)`.
- **Shapes**: 56 px pill buttons (radius 100), cards radius 24 to 32, white label chips radius 9 with hairline, category pills radius 100 with orange text, dashed-border stat chips. Shadows `0 12px 40px rgba(14,25,45,.08)`, `0 24px 70px rgba(14,25,45,.14)`, CTA glow `0 10px 28px rgba(255,78,8,.28)`.
- **Type sizes at 1440** (corporate): hero line 1 48/75 at 800, line 2 serif 64/75; h2 36 to 44; card titles 22 at 800; body 18 and 16; small 14 and 13. Bigger is welcome for the deal headline (64 to 88 px). At most five or six sizes per fold.
- **Layout at 1440**: 1200 column, 120 margins; hero about 800 high; text column about 656, gutter 72, tile column about 470 to 500 (the client wants the tile to own about 40% of the fold).
- **From the app**: the notched photo card with the orange lip, coin badges, tier pills, the glossy coin, the green-and-gold Christmas banner (`radial-gradient(40% 220% at 100% 30%,rgba(110,140,60,.55),transparent 70%), linear-gradient(90deg,#12402E,#2A5136 50%,#40663C)` with `#ECE9BA` text), the purple-to-orange coin banner (`#DA6146 → #70468F`), flat orange 46 to 54 px pill CTAs.
- **Motion**: curve `cubic-bezier(0.22,1,0.36,1)`, transform and opacity only, reduced-motion safe, nothing blinks. Button hover: lift 2 px + one shine sweep (corporate).

## 4. Christmas: strong, local, on brand

The client wants a VERY strong Christmas flavour. Mauritius has Christmas at 30 degrees: the flamboyant tree in vermilion bloom is "the Christmas tree", plus fairy lights, gifts, baubles, lychees. So: NO snow, fir, reindeer, Santa, knitwear, red-plus-bright-green pairing, religious imagery. YES: keyhole baubles (the brand glyph on a bauble) on gold strings, gift ribbon and wrapping paper made from the glyph, gift tags and tickets for the code, fairy-light garlands, gold (`#F9D25A`, text-safe gold on light `#8A6400`), deep greens from the app's own Christmas banner (`#0C2A20`, `#12402E`, `#2A5136`, `#40663C`), flamboyant vermilion `#EE3A12` (6 degrees of hue from brand orange), petals, spark bursts, advent doors with a keyhole lock for the upcoming Drops.
Rules: never decorate the logo, the merchant photo, the CTA or form fields; decoration never overlaps text; the redeem steps stay clean until the success moment; at most one lead motif per fold; everything decorative is `aria-hidden="true"`.
A first-time viewer must say "Christmas" AND "PassPrivé" within one second of seeing the first fold.

## 5. Quality bar and self-check (do this, do not skip)

- Judge screenshots, never code. Render at 1440 wide (a 1440x900 first screen AND the full page) and at 390 wide (390x844 first screen AND full page). Also render once with the viewport as tall as the whole page (that is how the canvas shows an artboard: no scrolling, everything visible at once): nothing may be hidden, half-revealed or mid-animation in that mode.
- One-second test: what do you see first? It must be the deal (photo + "Free mocktail with every plate" + Redeem deal). Five-second test: a stranger can say what PassPrivé is, what they get today and what to tap.
- Less text, more imagery. If a block has more than about 25 words, cut or replace with a picture.
- Phone (390): its own composition, not the desktop squeezed. The tile and its button are reachable within one short scroll; nothing overflows horizontally; buttons keep their label on one line; touch targets 44 px or more.
- No AI-slop tells: no three identical icon cards, no emoji, no lorem, no vague verbs ("unlock", "seamless", "elevate", "supercharge"), no fake stats, no stock gradient blobs that are not the brand's.
- Contrast 4.5:1 for text (3:1 from 24 px bold). Visible focus rings. Real buttons, links, inputs with labels.
- Console and network must be error-free in the local preview.
