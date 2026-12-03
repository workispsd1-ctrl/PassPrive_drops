# PassPrivé soft launch: Christmas art direction

Research date: 26 November 2026. Scope: how to give the Drops landing page a strong Christmas flavour that is true to Mauritius (midsummer) and to the PassPrivé brand.

**Proof files (all motifs below are coded and rendered, not just described):**

| File | What it is |
|---|---|
| `<scratch>/research/xmas/route-a-flamboyant-noon.png` | Hero board, Route A (1440 x 860) |
| `<scratch>/research/xmas/route-b-banane-night.png` | Hero board, Route B |
| `<scratch>/research/xmas/route-c-served-cold.png` | Hero board, Route C |
| `<scratch>/research/xmas/motif-kit.png` | Motif sheet: every motif on light and dark grounds |
| `<scratch>/research/xmas/defs.svg` | Shared SVG `<defs>`: glyph symbol, bauble gradients, flamboyant flower, lychee, sparkle, bow (7.7 KB) |
| `<scratch>/research/xmas/kit.css` | Tokens, tag, ticket, ribbon, garland, wrapping paper, doors, steps, keyframes, reduced-motion block (13 KB) |
| `<scratch>/research/xmas/kit.js` | Generators: `ppBauble`, `ppGarland`, `ppFrond`, `ppCanopy`, `ppBunch`, `ppDoors`, `ppBurst` (run once at build, paste the output as static markup) |
| `<scratch>/research/xmas/motif-kit.html`, `routes.html` | The pages the PNGs were rendered from (open with `file://`; `node shot.js <file> <outDir> 1536` re-renders) |

The boards use a drawn placeholder for the CocoChill photograph and placeholder copy ("Christmas, one drop at a time." and "Christmas, served cold." are the copy deck's picks). They are direction proofs, not final layouts.

---

## 0. What the research says

### 0.1 Christmas in Mauritius, as it is lived

| # | Finding | Source |
|---|---|---|
| M1 | It is high summer: "the temperature is never too far from 30 degrees", people celebrate in shorts under mango and coconut trees, "no snow or fir tree". Cities are decorated, pavements are "flooded with street vendors", malls stay open late. | https://www.expat.com/en/expat-mag/6412-how-do-mauritians-celebrate-christmas.html |
| M2 | The flamboyant (Delonix regia) flowers in "clusters of red to vermillion"; buds appear in late October and the trees are most striking in December. When they bloom Mauritians say **"Banané pé costé"** (New Year is coming). | https://mautourco.com/from-nude-to-vermillion-walk-into-the-new-year/ |
| M3 | Mauritians call the flamboyant their "Christmas tree"; its flowers are traditionally **"fleurs banané"**; bus and truck drivers used to dress their vehicles with them for the year-end festivities (custom now gone). Flowers fall quickly and carpet the roads. | https://cdn.beachcomber-hotels.com/beachcomber-magazine/06/72 |
| M4 | Botany to draw from: four spreading scarlet or orange-red petals, plus a fifth upright "standard" petal, slightly larger, marked with yellow and white; feathery bipinnate leaves. In Mauritius and La Réunion the tree "announces the coming of the new year". | https://en.wikipedia.org/wiki/Delonix_regia |
| M5 | The flamboyant blooms from November into January and is nicknamed the "Mauritian Christmas Tree" (search snippet only; the page blocks automated fetches). | https://rove.me/to/mauritius/flamboyant-tree-blossom |
| M6 | On the table: lychees ("litchis"), mangoes and longans are ripe at Christmas; bougainvillea and hibiscus decorate the table; families go to the beach, some camp overnight; the tree at home is a filao (casuarina) or artificial; malls have carols, window displays, trees and even fake snow and a Santa on a sleigh; the evening "usually ends with fireworks and firecrackers". | https://www.yoursunlife.com/blog/christmas-in-mauritius |
| M7 | Lychee season starts at the end of November and peaks in December; roadside stalls sell them; Kreol word "letchi" (search snippets only). | https://www.jidlonacestach.cz/en/lychee/ · https://www.audleytravel.com/us/mauritius/country-guides/a-seasonal-guide-to-mauritius |
| M8 | Families pitch tents on public beaches on 24, 25 and 31 December (Flic en Flac, Mon Choisy, Pereybère, Le Morne, Blue Bay) with "tents, lanterns, guitars and ravannes". From late November the malls (Bagatelle, La Croisette, Tribeca, Phoenix Mall, Cascavelle) turn festive with "giant Christmas trees" at the entrances; Caudan Waterfront hosts a Christmas market. At midnight on 31 December "firecrackers explode, rockets light up the sky, and sparklers crackle everywhere". | https://www.expat.com/en/expat-mag/12256-christmas-and-new-year-in-mauritius-beaches-parties-and-traditions.html |
| M9 | The family lunch is the centre: a big lunch or dinner at the parents' or grandparents' home, no single menu (briani, turkey with potato gratin, chicken curry, noodles), a table "always very colorful". The 24th is the most exciting night for children. Celebrated by Catholics and by families of other faiths. | https://www.expat.com/en/expat-mag/6412-how-do-mauritians-celebrate-christmas.html |
| M10 | The old natural tree was "un vrai sapin, un filao ou un Araucaria". Local French-language press writes "père Noël" (milk and biscuits left out for him). | https://fr.allafrica.com/stories/202512230328.html · https://fr.allafrica.com/stories/202512250048.html |
| M11 | The December shopping rush peaks when the 13th-month bonus is paid; markets (Mahébourg, Curepipe) and malls fill up, with "décorations scintillantes et chants de Noël". Useful for a savings app: December is when people have money and are spending it. | https://fr.allafrica.com/stories/202512150361.html |
| M12 | **Kreol greetings, verified:** "Zwaye Nwel!" = Merry Christmas, "Bonn ane!" = Happy New Year, "Alavot!" = cheers, "Bonn apeti!" = enjoy your meal (Assimil phrasebook, section "Souhaits", pp. 58 to 59). A Mauritian daily ran a Kreol piece titled "ZWAYE NWEL ZWAYE NWEL ZWAYE NWEL" on 23 December 2019. | https://www.assimil.it/estratti/Assimil-9782700506617_estratto.pdf · https://www.lemauricien.com/le-mauricien/zwaye-nwel-zwaye-nwel-zwaye-nwel/317032/ |

**Not verified, do not use in copy:**
- "Bonhomme Noël" / "Bonom Nwel". No Mauritian source turned up in several searches; the press pieces fetched use "père Noël" or "Santa". The page should not show a Santa figure at all (section 4), so the question does not arise.
- "Banané" as a greeting. It is attested as the everyday name of the New Year season ("Banané pé costé", "fleurs banané", a Mauritian brand post titled "Zwaye nwel ek banané !" at https://www.facebook.com/swapcash.mu/videos/zwaye-nwel-ek-banan%C3%A9-/1350355925407893/, title seen in search results only). The phrasebook spelling of the greeting is "Bonn ane!". Use "Bonn ane" as the greeting; treat "Banané" as a noun and have a native speaker approve it before it ships.
- The lychee-and-Christmas link rests on travel and resort blogs, not on a local newspaper. It is safe as imagery, not as a claim.

**The design consequence in one sentence:** the island already has a Christmas colour, and it is the brand's colour. Flamboyant vermilion (#EE3A12, hue 11 degrees) sits 6 degrees from PassPrivé orange (#FF4E08, hue 17 degrees). The festive layer therefore needs no foreign red; it needs the brand orange, a deep green for foliage (the app's own Christmas banner green) and gold for light.

**Shelf life.** The flamboyant belongs to Christmas and to New Year (M2, M3, M4), and the 31 December fireworks are as big as Christmas (M8). The same art direction can run from late November to about mid-January if the page has a season switch: `data-season="nwel"` (to 25 December: baubles, "Zwaye Nwel"), `data-season="banane"` (26 December on: baubles swap for spark bursts, ribbon says "Bonn ane"), `data-season="off"` (festive layer removed, page still complete).

### 0.2 How good brands do a summer Christmas

| # | Example | What to take from it | Source |
|---|---|---|---|
| C1 | Dec the Malls, Australian shopping-centre displays | Native flora (eucalyptus blossom) "enlarged, simplified and stylised" into bold forms; "festive without being overly literal"; no caricature swaps like surfing Santas; metallic gold, LEDs with a "gentle twinkle". | https://shoppingcentrenews.com.au/partner-content/creating-uniquely-australian-christmas-displays |
| C2 | City of Sydney Christmas identity, HOLT (2016) | One abstract tree built from hundreds of triangles with "leaves" of colour blowing off it; more than 350 jewel tones; a contemporary serif for "Happy Christmas". A system, not a set of clip-art. Petals blowing off a canopy is the same move. | https://www.bandt.com.au/?p=1135651 |
| C3 | Kmart Australia (BWM) | "Ditched red and green in favour of more vibrant colours" (search snippet). | https://www.bandt.com.au/advertising/campaign-bwm-launches-kmart-chrissy-countdown |
| C4 | Bonds, "White Christmas Down Under" (Leo Burnett Melbourne) | The only "white" is a salt flat; the product colours carry the season (search snippet). | https://campaignbrief.com/?p=124187 |
| C5 | R.M.Williams "Give Me Home" (2024); Natio x Lamai Anne | The local tree (gum) or local flora as the Christmas symbol (search snippets). | https://lbbonline.com/news/rmwilliams-holiday-campaign-celebrates-iconic-gum-tree · https://www.natio.com.au/blogs/discoveries/our-christmas-collaboration-with-lamai-anne |
| C6 | Mecca holiday campaigns (Kaylene Whiskey 2023 and later artists) | The brand drops its usual pink and lets one artwork run across boxes and 100 store windows: the festive layer is a single pattern system applied everywhere. Precedent for a wrapping paper built from our glyph. | https://thedesignfiles.net/news/mecca-kaylene-whiskey |
| C7 | Aesop festive kits 2025 | Eight kits and a first advent calendar; palette taken from Le Corbusier's Architectural Polychromy. A premium brand does Christmas with a disciplined palette and no Christmas iconography at all. | https://elle.com.sg/beauty/8-aesop-festive-gift-kits-for-every-type-of-personality/ |
| C8 | SPAR South Africa, "A Christmas Like No Other"; Pick n Pay | Sun instead of snow is the story itself; "all the sensory markers of a South African Summer Christmas" (search snippets). | https://www.bizcommunity.com/article/barry-swaps-snow-for-sunshine-in-spars-festive-south-african-ad-707562a · https://www.bizcommunity.com/article/pick-n-pay-rolls-out-first-halo-led-tvc-starring-mango-groove-841083a |
| C9 | Orchard Road light-up, Singapore 2025 | "A soft colour palette": gold, rose gold and silvery white with ribbon swirls, plus local icons (Merli, a trishaw). It still stages "snowfall" shows: tropical cities import snow when they run out of ideas. | https://mothership.sg/2025/10/orchard-road-christmas-light-up-2025/ |
| C10 | L'Occitane au Brésil, "Natal que é o Puro Suco do Brésil" (BETC Havas, 2025) | Christmas lights hung on a mandacaru cactus, the fight for the fan, beach and backyard; a "Natal Tropical" pop-up. Local plant plus fairy lights equals Christmas. | https://www.meioemensagem.com.br/portfoliodeagencias/agencias/betc-havas-3/trabalhos/loccitane-au-bresil-estreia-campanha-natal-que-e-o-puro-suco-do-bresil-com-bianca-andrade/ |

Pattern across all ten: (1) one local plant stands in for the fir tree, (2) the brand's own palette is kept and extended with gold, (3) the motifs are simplified and systematic, (4) lights and ribbon do the "Christmas" work, not Santa or snow.

### 0.3 "12 days", advent calendars and drops

| # | Finding | Source |
|---|---|---|
| D1 | December 2025: Target Circle "Deal of the Day", S'well "12 Days of Surprises", Kroger "12 Days of Merry Deals", Roller Rabbit "12 Days of Printmas" (a new print daily at 12 p.m.), Miron Crosby "12 Days of MC" (one limited boot a day, 15 to 30 pairs). Reported effect at Miron Crosby: site sessions up over 60% in the first two days, launch sales 50% above normal. Brands do it to bring shoppers back daily. Caution quoted in the piece: the mechanic can make shopping "feel addictive". | https://www.modernretail.co/marketing/brands-bet-on-12-days-of-deals-and-other-limited-time-drops-to-drum-up-excitement-between-cyber-monday-and-christmas/ |
| D2 | App-based "12 days" at US convenience chains: customers "check each day", tap to redeem, then show the phone or scan a barcode at the till; collecting tokens across days raises return visits. Same journey as ours. | https://www.rovertown.com/ideas-insights/twelve-days-of-christmas-app-promotions-in-2023 |
| D3 | Vendor playbooks (weak evidence): one new offer per day; make Day 1 a soft opener that announces the series. | https://joy.so/blog/12-days-of-christmas-promotion-ideas/ · https://onesignal.com/blog/12-days-of-mobile-messaging-a-holiday-playbook-for-marketers/ |

What this means for the Drops grid (section 2.8): number every door, put a real date on the next one, keep a fixed rhythm (same weekday and hour), show only doors that have a signed deal behind them, and never fake a countdown (the copy deck, findings 4 and 5, already sets that rule).

---

## 1. Three art-direction routes

Brand constants in all three: DM Sans 400 to 800 with Libre Baskerville bold italic accent words, 24 to 32 px radii, pill buttons, the signature gradient on the primary CTA only, the logo never decorated, the CocoChill photograph never decorated.

Shared festive tokens (in `kit.css` as `--fx-*`):

| Token | Hex | Origin | Notes |
|---|---|---|---|
| Vermilion | `#EE3A12` | flamboyant petal | White text on it: 4.0:1, large type only |
| Scarlet | `#C4260D` | petal base | Text-safe on peach: 5.5:1 |
| Petal light | `#FF7A4D` | petal tip | Decoration |
| Canopy green | `#12402E` | app Christmas banner, left stop | White on it 11.7:1; pale gold on it 9.4:1 |
| Frond green | `#2A5136` | app banner, centre stop | |
| Moss | `#40663C` | app banner, right stop | |
| Night green | `#0C2A20` | new, darker sibling of canopy | Gold on it 10.5:1 |
| Sage line | `#708B65` | app chip outline | |
| Gold | `#F9D25A` | app gold bauble | On navy 12:1. Never as text on white |
| Gold light / deep | `#F7DF95` / `#A89039` | app bauble highlight / cap | |
| Pale gold ink | `#ECE9BA` | app chip text | For text on green |
| Gold text on light | `#8A6400` | derived | 5.1:1 on `#FFF7F3` |
| Bauble red | `#D21820` | app red bauble | One per viewport at most |
| Lychee / deep | `#D9415A` / `#A8243F` | fruit skin | Deep is text-safe on peach (6.6:1) |
| Blush / flesh | `#F7C9C4` / `#FFF6F1` | fruit | Blush is close to the app home header `#F3C4BE` |
| Pool / pool deep | `#22B9DF` / `#0F7CA8` | CocoChill pool, merchant research | Pool is decoration only (2.3:1 with white); pool deep carries white text at 4.7:1 |
| Sky | `#D7F0FF` | corporate sky glow | |

### Route A: Flamboyant Noon (light)

![Route A](xmas/route-a-flamboyant-noon.png)

**Idea.** The Mauritian Christmas tree is in bloom over the page. A flamboyant branch hangs into the header from behind the announcement ribbon, vermilion against the corporate peach wash; a couple of keyhole baubles hang from it on gold strings; a few petals drift down through the white space. It is Christmas at lunchtime, bright and warm, and because flamboyant red is almost the brand orange, the whole thing reads as PassPrivé first and Christmas second. Green appears only as foliage and as the app's own Christmas banner, reused as the announcement ribbon, so the page and the app share one festive vocabulary.

**Palette extension.** Ground `#FFEFE9` to `#FFFFFF` (unchanged). Vermilion `#EE3A12`, scarlet `#C4260D`, petal light `#FF7A4D`, standard-petal cream `#FFF3E4` with `#FFC53D` flecks. Canopy `#12402E`, frond `#2A5136`, moss `#40663C`. Gold `#F9D25A` for strings, caps and sparkles; `#8A6400` if gold must be text. Sky glow `#D7F0FF` behind the tile. Area budget: peach and white 70%, ink 12%, orange and vermilion 8%, green 5%, gold 3%, blue 2%.

**Hero composition (1440).** 40 px announcement ribbon in the app banner recipe (green gradient, pale gold text: "Zwaye Nwel · Drop 01 is live · early members only"). Header on the wash. Canopy 600 x 266 at x 236 to 836, y 40 to 306, sitting in the gap between logo and nav, faded at both ends with a mask so it never touches the logo. Two baubles on strings at x 750 to 860, ending above y 290. Left column starts at y 306: flag chip, two-line headline (sans line in ink, serif line in the brand gradient), one line of copy, Drops doors along the bottom. Tile right, 480 wide, top 150, with the corporate sky glow behind it. Seven to nine petals placed in empty space only.

**Signature motif.** The flamboyant flower: four vermilion petals and one cream standard petal with red streaks. Second: the keyhole bauble.

**Deal tile.** White card, radius 32, orange-tinted shadow `0 40px 90px rgba(255,78,8,.20)`. A swallowtail ribbon tab "Drop 01" in the signature gradient overlaps the top-left edge by 8 px. Photo untouched. Merchant strip in pool deep `#0F7CA8`. "FREE MOCKTAIL" in DM Sans 800, "with every plate" in orange serif italic. Gradient pill CTA. After redemption the tile's lower half becomes the gift tag carrying the code (section 3.1).

**What moves.** Petals fall slowly (5 to 7 on screen, 12 to 18 s each). Baubles swing once on load and once when scrolled back into view. The canopy shifts 6 px on scroll. The CTA keeps the corporate shine sweep on hover. Doors open a crack on hover. Nothing blinks.

**Strengths / risks.** Closest to the corporate site; survives into January; strongest local truth. Risk: the canopy is the heaviest asset (18 KB of SVG, 204 nodes after reuse of one frond) and must be kept away from text.

### Route B: Banané Night (dark)

![Route B](xmas/route-b-banane-night.png)

**Idea.** The island after dark between the 24th and the 31st: lanterns on the beach, fairy lights in the mall atrium, sparklers and rockets at midnight. The app's Christmas banner (deep green, gold, one red) and the corporate launch modal (navy with an orange glow) are scaled up into a whole first fold. A garland of warm bulbs swags across the top, the deal tile is the one lit window in the night, and three line-drawn bursts sit quietly behind it. It is the most "Christmas" of the three at first glance and the most premium, a natural home for the Black tier.

**Palette extension.** Ground `linear-gradient(165deg,#0E192D 15%,#0C2A20)` with `radial-gradient(90% 70% at 72% 8%,rgba(255,78,8,.20),transparent 60%)` on top. Cards and doors `#12402E`; chip `#385E4A` with `#708B65` outline and `#ECE9BA` text (the app chip). Lights `#F9D25A`, `#FFE3A0`, `#FFA582`, `#FF4E08`. One `#D21820` bauble per viewport at most. Text white, `#C5D1DF`, `#9AA7BD`.

**Hero composition.** Ribbon in 5% white with a gold hairline. Garland directly under it, full width (span 240, sag 24). Header on dark with a white CTA pill. Headline in white, serif line in a peach-to-gold gradient. 1-2-3 steps as outlined baubles on a wire. Doors in green wrapping paper with gold numerals. Tile white for legibility, with a gold hairline and a warm halo: `0 0 0 1px rgba(249,210,90,.55), 0 0 90px rgba(249,210,90,.22), 0 40px 90px rgba(0,0,0,.5)`. Three bursts behind the tile at 35 to 50% opacity. Two baubles (night with gold rim, gold) between headline and tile.

**Signature motif.** The fairy-light garland. Second: the spark burst (which becomes the lead motif after 25 December).

**Deal tile.** Gold swallowtail tab. A dusk photograph if the merchant has one (the venue's pool is lit magenta-violet at night, per the merchant research). Everything below the photo stays white-card standard.

**What moves.** Bulbs twinkle out of phase (2.6 to 4 s periods). One burst draws itself once on load, then rests. Sparkles turn and breathe. Baubles swing once.

**Strengths / risks.** Maximum festive impact; gorgeous for the reveal moment. Risks: the corporate site is light, so a dark first fold breaks "match the corporate website"; a daylight pool photo looks pasted onto a night ground; the long page below has to climb back to peach; dark plus fairy lights is the look every Christmas template has.

### Route C: Served Cold (light, cool)

![Route C](xmas/route-c-served-cold.png)

**Idea.** Christmas in Mauritius is a long lunch with something iced in your hand. This route leads with the product of Drop 01 (a free mocktail) and the season's fruit: lychees hang in bunches the way baubles do, and peel the way presents unwrap. Peach meets pool turquoise, with lychee pink as the festive accent, ice cubes for sparkle and a band of pool water at the foot of the fold. Line: "Christmas, served cold."

**Palette extension.** Ground `linear-gradient(180deg,#FFEFE9,#FFF7F3 45%,#EAF7FD)` plus a `#D7F0FF` glow lower right. Pool `#22B9DF` at 16 to 20% for water, pool deep `#0F7CA8` for the ribbon and strip, `#0B5F80` for small text. Lychee `#D9415A`, lychee deep `#A8243F`, blush `#F7C9C4`, flesh `#FFF6F1`. Leaf `#2A5136`. Orange stays on the CTA.

**Hero composition.** Ribbon in pool deep. One lychee bunch hangs in the gap between logo and nav. A half-peeled lychee and three ice cubes float between headline and tile. Three translucent wave layers fill the bottom 230 px behind the doors. Serif headline line in an orange-to-lychee gradient.

**Signature motif.** The lychee bunch. Second: the ice cube.

**Deal tile.** Lychee-gradient tab, teal-tinted shadow `0 40px 90px rgba(15,124,168,.22)`, serif line in lychee. Otherwise standard.

**What moves.** The bunch sways; ice cubes bob (6 px, 5 to 7 s); wave layers drift sideways at different speeds; the peeled lychee rocks 4 degrees.

**Strengths / risks.** Freshest, most summery, most appetising next to a drink photo. Risks: without the word "Christmas" it reads as a summer promotion; pink is a new hue for the brand; the pool language is borrowed from one merchant and will not suit Drop 02 if that is a spa or a shop; a small lychee can be read as a strawberry.

---

## 2. Motif kit (SVG and CSS only)

Rules for the whole kit: every decorative element is `aria-hidden="true"`, `pointer-events:none`, and is removed by `data-season="off"`. Decoration never overlaps text, the CTA or the photograph. The 3D Privé coin stays a raster (app design system A8).

Shared symbol: the brand glyph as a monochrome `<symbol id="pp-glyph" viewBox="0 0 25.5566 27.7754">` holding the three logo paths with no fill attribute, so each `<use>` sets its own `fill`.

### 2.1 Keyhole bauble

`ppBauble(colour, {string, w})` in `kit.js`. One 100 x 150 viewBox, drawn back to front:

| Part | Geometry | Paint |
|---|---|---|
| String | line (50, -len) to (50, 14) | `#C9A03A`, 1.4 |
| Loop | circle c(50,19) r 5 | stroke `#D9A93A` 2.4, no fill |
| Cap | rect x 40, y 23, 20 x 13, rx 3 | horizontal gradient `#A89039` 0, `#F7DF95` .35, `#F9D25A` .7, `#A07C22` 1; lower third shaded `#7A5A16` at 35% |
| Ball | circle c(50,82) r 46 | `radialGradient cx 35% cy 28% r 80%`, four stops (table below) |
| Glyph shadow | `<use href="#pp-glyph" x="31" y="63.3" width="38" height="41.3">` moved (1.2, 1.8) | black 18% |
| Glyph | same box (38 wide = 41% of the diameter) | per colourway |
| Highlight | ellipse c(30,62) rx 7 ry 14, rotate 32; dot c(24,80) r 2.2 | white 34%; white 50% |
| Rim (night only) | circle r 45.2 | stroke `#FDE09C` 70%, 1.2 |

| Colourway | Stops 0 / .3 to .35 / .62 to .8 / 1 | Glyph | Use |
|---|---|---|---|
| orange ("coin") | `#FFC09C` / `#FF6A30` / `#FF4E08` / `#B92F00` | `#FFE8C0` | default; echoes the Privé coin |
| gold | `#FFF3C4` / `#F9D25A` / `#D9A93A` / `#9A7420` | `#0E192D` | pair with orange |
| red | `#FF8C63` / `#EE3A12` / `#C4260D` / `#7E1406` | `#FFE8C0` | flamboyant; one per view |
| green | `#8FCB9C` / `#40915F` / `#1F7148` / `#0C3A26` | `#FFFDF5` | Starter tier (app Free green) |
| blue | `#8FC6F5` / `#1D68FF` / `#0031D3` / `#001C7A` | `#FFFFFF` | Plus tier |
| night | `#5A4A3A` / `#272020` / `#0E0C18` / `#050408` | `#FDD77C` | Black tier |

Placement: 44 to 70 px wide, at most three in a viewport, always hanging from a real edge (ribbon bottom, card top, section top). The swing pivot is the top of the string: `transform-origin: 50% calc(var(--string) * -1)`. In the pre-sale fold each tier card gets its tier bauble; next to it the raster coin can hang the same way (CSS cap 20 x 12 with the cap gradient, 1.4 px gold string) to say "what you pay comes back as credits".

### 2.2 Gift tag and ticket for the promo code

**Gift tag** (`.tagwrap > .tag` in `kit.css`): white, height 96, radius 18, left end chamfered with `clip-path: polygon(30px 0,100% 0,100% 100%,30px 100%,0 calc(100% - 30px),0 30px)`. Eyelet: 14 px circle at left 14 px, filled with the page ground, 2 px gold inset ring. String: `<path d="M66 48C40 52 30 30 16 22C6 16 0 8 4 0">`, gold 1.6, in a 70 x 60 SVG at left -46, top 6. Because `clip-path` cuts box shadows, the shadow goes on the wrapper as `filter: drop-shadow(0 10px 22px rgba(255,78,8,.18)) drop-shadow(0 1px 0 rgba(224,186,170,.9))`. Label "YOUR CODE": 700 10 px, tracking .16em, `#6B788B`. Code: DM Sans 800, 34 px, tracking .14em, `font-variant-numeric: tabular-nums`, navy, two groups of four split by an orange middle dot, `user-select: all`. On dark grounds the tag turns gold (`linear-gradient(180deg,#FFF7E0,#F9D25A)`) with navy code (12:1).

**Ticket** (`.ticket`): for the "show this at the restaurant" state and the SMS landing view. White, radius 22, two 11 px half-circle notches at 64% of the height made with a two-layer radial-gradient mask (in `kit.css`), a `2px dashed #E0BAAA` perforation on the same line, deal above, code below.

Code alphabet: no 0/O, 1/I/L, so staff can type it on the merchant dashboard without errors.

### 2.3 Ribbon

- **Swallowtail tab** (`.ribbon-tab`): 64 px wide, padding 12 px top and 24 px bottom, `clip-path: polygon(0 0,100% 0,100% 100%,50% calc(100% - 14px),0 100%)`, signature gradient (gold gradient `#F7DF95, #F9D25A 45%, #D9A93A` on dark). Holds "DROP" (700 9 px, tracking .16em) over the number in Libre Baskerville bold italic 24 px. On the tile: `left:26px; top:-8px; box-shadow:0 8px 16px rgba(14,25,45,.25)`.
- **Band** (`.ribbon-band`): 22 px strips, signature or gold gradient, plus a grosgrain texture `repeating-linear-gradient(90deg,rgba(255,255,255,.14) 0 1px,transparent 1px 5px)` in soft-light. One vertical at 29% from the left and one horizontal at 30% from the top make a wrapped parcel.
- **Bow** (`<symbol id="bow" viewBox="0 0 120 84">`): tails `M56 44L34 80L45 75L50 83L64 48Z` and `M64 44L86 80L75 75L70 83L56 48Z`; loops `M60 40C42 8 8 4 5 28C2 52 40 56 60 40Z` and its mirror `M60 40C78 8 112 4 115 28C118 52 80 56 60 40Z`; inner loop shades at 18% black; knot `rect x=51 y=29 width=18 height=22 rx=7` with an 18% white overlay. Fill: `linearGradient` (0,0) to (1,1), `#FF4E08` at 5%, `#0031D3` at 110%, or the gold gradient.

The signature-gradient ribbon is the most ownable Christmas device in the kit: nobody else's ribbon runs orange into violet.

### 2.4 Fairy-light garland

`ppGarland(svg, {span, sag, y0, n})`. Each swag is a quadratic curve from (x0, y0) through control (x0 + span/2, y0 + 2·sag) to (x0 + span, y0), so the lowest point is exactly y0 + sag. Defaults: span 240, sag 20 (24 on dark), y0 6, n = 6 bulbs per swag; SVG height 52.

- Bulb i sits at t = (i + 0.5)/n: x = x0 + span·t, y = y0 + 4·sag·t·(1 - t). With the defaults: x offsets 20, 60, 100, 140, 180, 220 and y 12.1, 21, 25.4, 25.4, 21, 12.1.
- Each bulb is rotated to hang square to the wire: angle = atan(4·sag·(1 - 2t)/span).
- Bulb drawing, origin on the wire: socket `rect x=-2.5 y=0 w=5 h=4.5 rx=1` in the wire colour; glass `ellipse cx=0 cy=11 rx=4.6 ry=7` with `filter: drop-shadow(0 0 5px <colour>)`; highlight `ellipse cx=-1.5 cy=8.5 rx=1.2 ry=2.4`, white 55%.
- Wire: 1.5 px, `#2A5136` on light, `#3F6652` on dark; a 2.2 px pin at every swag end.
- Colour order, light grounds: `#FF4E08, #F9D25A, #0031D3, #EE3A12, #F9D25A, #40915F`. Dark grounds: `#F9D25A, #FFE3A0, #FF4E08, #F9D25A, #FFA582, #FFE3A0`.
- Mobile: span 160, n 4.

Use along the top edge of one or two sections (close band, pre-sale header), never on every section. A 662 px garland is 7.5 KB of markup; generate once per breakpoint or at load.

### 2.5 Flamboyant: flower, petals, frond, canopy

**Petal** (`#f-p`), base at the origin, tip at y = -42:
`M0 0C-1.2-7-2.5-12-8-18C-15-25.5-15-37-6.5-41C-2.5-42.8 2.5-42.8 6.5-41C15-37 15-25.5 8-18C2.5-12 1.2-7 0 0Z`
Fill: `linearGradient gradientUnits="userSpaceOnUse"` (0,0) to (0,-42): `#B81F0A`, `#EE3A12` at 45%, `#FF6A30`. The narrow claw at the base is what makes it a flamboyant and not a hibiscus: the centre of the flower shows gaps.

**Flower** (`#flamboyant`, about 100 x 100 at scale 1, centred on the origin):
1. Four petals at `rotate(72)`, `rotate(144)`, `rotate(216)`, `rotate(288)`.
2. The standard petal at 0 degrees, `scale(1.1)`: fill gradient `#FFD9A8` to `#FFF3E4` to `#FFFFFF`, 0.8 px vermilion stroke; a yellow blotch `ellipse cx=0 cy=-17 rx=4.2 ry=8`, `#FFC53D` at 60%; five red streaks `M0-8V-31M-2-10L-5.5-28M2-10L5.5-28M-3.8-14L-9.5-25M3.8-14L9.5-25`, `#D62A10`, 1.1, round caps.
3. Five stamens on the lower side: `M0 0Q9 8 8 22M0 0Q3 12-2 25M0 0Q-8 9-11 20M0 0Q14 4 19 14M0 0Q-13 3-20 11`, `#B81F0A` 1 px, each ending in a 1.5 px `#FFC53D` dot.
4. Centre dot r 3.4, `#7E1406`.

**Loose petals** for drifting and confetti: the same path with `skewX(-12)` and scale 0.35 to 0.6, opacity 0.6 to 1; a flat `#FF7A4D` version for the far layer.

**Frond** (`ppFrond(x, y, len, rot, {n, bend})`), the trick that keeps a feathery bipinnate leaf cheap: the rachis is a quadratic curve of length `len`; N = 11 pairs of pinnae leave it at plus and minus 68 degrees; each pinna is a single `<line>` with a fat dashed stroke, `stroke-width = 7.5·(1 - 0.45t)` and `stroke-dasharray="2.2 1.5"`, so the dashes read as rows of tiny leaflets; a 0.8 px solid line on top is the midrib. Pinna length = 0.24·len·(1 - 0.6t²). Colours alternate `#2A5136` and `#40663C`. One frond is 68 nodes; define it once and `<use>` it.

**Canopy** (`ppCanopy({seed})`, viewBox 676 x 300): a 7 px branch `M-20 34C120 10 250 64 380 40C470 24 560 44 696 12` in `#5A3E2E` with two 3.5 px twigs; 11 fronds placed by `<use>` with rotate 14 to 112 degrees and scale 0.75 to 1.13; 7 flower clusters of 4 to 9 flowers (45 in total) scattered by a seeded generator (seed 7) inside ellipses with radii 55 by 35, flower scale 0.55 to 1.05, any rotation; 7 loose petals below. Result: 18 KB, 204 nodes. Fade both ends with `mask-image: linear-gradient(90deg,transparent,#000 10%,#000 86%,transparent)`. Behind it, one corporate-style orange glow (`radial-gradient(closest-side,rgba(255,78,8,.28),transparent)` with `filter: blur(20px)`) gives depth for free.

Mobile: do not shrink the canopy. Use one cluster (a sprig of 5 flowers and 2 fronds, about 140 px) at the top right, behind the ribbon edge.

### 2.6 Lychee

One 60 x 80 viewBox.
- Fruit outline (`#ly-shape`): `M30 22C43 21 53 31 52.5 46C52 61 42 71.5 30 71.5C18 71.5 8 61 7.5 46C7 31 17 21 30 22Z`.
- Three stacked fills on that outline: skin `radialGradient cx 36% cy 30% r 78%` (`#F7949B`, `#E24C63` 40%, `#C22E4B` 78%, `#8F1B36`); a yellow shoulder `radialGradient cx 55% cy 6% r 42%` (`#F6C36A` 75% to 0%); the bumps, a `<pattern width="7" height="6" patternTransform="rotate(18)">` with a dark dot (c 2,2 r 1.5, `#7A0A28` 30%) and a light dot (c 5.5,5 r 1, `#FFC9CC` 40%).
- Stem: `M30 23C30 14 32 8 36 2`, `#6B4A2B`, 2.5, round cap. Highlight: ellipse c(21,38) 4.5 x 8, rotate 24, white 22%.
- **Half-peeled**: fill the outline with flesh (`radialGradient` white, `#FBEDE8` 60%, `#E6C8C6`), then draw the skin layers again clipped by a zigzag `M0 44L8 50L15 43L22 51L30 44L38 52L45 44L52 50L60 43V80H0Z`.
- Leaf: `M0 0C12-9 27-7 38 4C26 9 12 8 0 0Z`, scaled 2 to 2.3.
- **Bunch** (`ppBunch()`, 230 x 210): a forked 3 px stem, two leaves at the top, four fruits at (32,98) (130,80) (86,124) (70,58), each rotated -14 to 10 degrees.

Use it at 60 px and above; below that it stops reading as a lychee. In Routes A and B it is a secondary motif (an empty state, the "enjoy" screen); in Route C it is the lead.

### 2.7 Wrapping paper from the brand glyph

A 72 x 72 tile used as a CSS background (`.wrap--peach`, `.wrap--green`, `.wrap--navy` in `kit.css`, about 1.1 KB each as data URIs):
- glyph at `translate(9 8) scale(.72)` (about 18 px wide);
- a second glyph at `translate(45 44) rotate(-18 9 10) scale(.72)`, which gives the diagonal half-drop rhythm;
- a 12 px four-point sparkle at (52,12): `M52 6c.4 3.8 2.2 5.6 6 6-3.8.4-5.6 2.2-6 6-.4-3.8-2.2-5.6-6-6 3.8-.4 5.6-2.2 6-6Z`;
- a dot r 1.8 at (17,53).

| Ground | Glyph | Sparkle | Dot |
|---|---|---|---|
| `#FFF1EA` peach | `#FF4E08` at 13% | `#F9D25A` at 80% | `#FF4E08` at 22% |
| `#12402E` green | `#ECE9BA` at 16% | `#F9D25A` at 80% | `#F9D25A` at 45% |
| `#0E192D` navy | `#FFA582` at 17% | `#F9D25A` at 80% | `#FFA582` at 40% |

Where it goes: the front of the advent doors, the cover of the code before it is revealed, the merchant form's side panel. Never behind body text.

### 2.8 Advent doors for the Drops

The keyhole in the logo is the reason this works: every door has a lock, and the lock is the brand.

Markup: `.doors > .door.is-live|is-next|is-locked > (.door__in + .door__leaf)`.
- `.door`: `aspect-ratio: 1/1.14`, radius 20 (16 in the compact hero strip), `perspective: 1400px`.
- `.door__leaf`: fills the door, wrapping-paper ground, `transform-origin: 0 50%`, `transition: transform .7s cubic-bezier(.2,.8,.2,1)`. Holds the number top left (Libre Baskerville bold italic 26 px, orange, or gold on dark), a 54 px lock disc in the middle (`linear-gradient(180deg,#FFA582 63.765%,#FF4800)`, the corporate hub tile, with a 24 px white glyph), and a caption bottom left (700 10 px, tracking .12em).
- `.door__in`: what is behind the door: the merchant photo with "Live now" and the name, on the orange tile gradient until a photo is supplied; inner shadow on the hinge side.

States:

| State | Leaf | Lock | Caption |
|---|---|---|---|
| `is-live` | `rotateY(-80deg)`: open, seen edge-on at the left; inside gets `padding-left: 26%` | hidden with the leaf | "Live now" inside |
| `is-next` | closed, 1.5 px orange (gold on dark) outline | orange disc with the `fx-pulse` ring, 2.4 s | "Unlocks 12 Dec" (a real date) |
| `is-locked` | closed, saturation 70% | white disc, peach glyph (gold outline and gold glyph on dark) | "Locked" |
| gone (later) | open, inside desaturated | | "Gone" |

Hover on a closed door: `rotateY(-14deg)`, a peek. Each door is a `<button>` or link with a full text name ("Drop 02, unlocks 12 December"); locked doors are `aria-disabled`. Show only real, signed drops. Desktop: one row. Mobile: a scroll-snap row of 132 px doors.

**Fourth fold tie-in.** The "blurred partner logos" can be this same grid: the partner logo sits inside the door at `filter: blur(10px)` and 60% opacity, the leaf stands ajar at -14 degrees. Blurred logos then have a reason to be blurred: they are behind a door that has not opened yet.

### 2.9 Sparkle and spark burst

- **Sparkle**, 24 box: `M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z`. Gold, white or orange. Four points only (see section 4).
- **Burst** (`ppBurst({n, cols})`): n = 14 rays from the centre, alternating long (radius 16 to 50, 2.4 px) and short (22 to 38, 1.6 px), round caps, a 2 px dot at radius 60 beyond each long ray; colours cycle gold, orange, peach. Reads as sparkler or firework. 1.9 KB.

### 2.10 Step baubles (the 1-2-3 prompt)

`.steps > .step` in `kit.css`: three 36 px discs joined by a sagging wire (a pseudo-element with a bottom border and `border-radius: 0 0 50% 50% / 0 0 100% 100%`), each with a 10 x 7 gold cap. Upcoming: white with a peach ring and an orange numeral. Current: the orange bauble gradient with a glow. Done: gold with a navy tick. Labels under each, four words at most.

### 2.11 Also available

- **App banner ribbon**: the app's Christmas banner recipe (`radial-gradient(40% 220% at 100% 30%,rgba(110,140,60,.55),transparent 70%), linear-gradient(90deg,#12402E,#2A5136 50%,#40663C)`) as the 40 px announcement bar with `#ECE9BA` text. This is the single strongest link between page and app.
- **Mocktail drawing** (`<symbol id="mocktail">` in `routes.html`): highball, striped straw, lime wheel, mint. Only a stand-in until a real photograph is cleared.
- **Ice cube** (Route C): `border-radius:14px; background:linear-gradient(135deg,rgba(255,255,255,.95),rgba(191,239,245,.55)); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.95), inset -8px -8px 18px rgba(34,185,223,.18), 0 12px 26px rgba(15,124,168,.18)`.

---

## 3. Micro-interactions

House rules: animate `transform` and `opacity` only; nothing loops faster than 2.4 s; at most three looping things visible at once; loops pause off-screen (IntersectionObserver) and when the tab is hidden; no sound; content never waits for an animation. Easing is the site's `cubic-bezier(.2,.8,.2,1)`. All of the below sit behind `@media (prefers-reduced-motion: no-preference)`; `kit.css` ends with a `reduce` block, and a Playwright run with `reducedMotion: 'reduce'` confirmed zero running animations on the motif sheet.

Coded and rendered in the proof files: 3.3 twinkle, 3.4 swing, 3.6 door states, hover peek and lock pulse, and the sparkle loop. The other rows are specifications for the build, not yet code.

| # | Moment | With motion | Reduced motion |
|---|---|---|---|
| 3.1 | **Code reveal ("unwrap")**, after OTP success | The code sits on the gift tag under a wrapping-paper cover crossed by a gradient ribbon and bow. The bow shrinks to 0.6 and fades (160 ms); the two ribbon halves slide apart 24 px and fade (240 ms); the cover splits along its middle with `clip-path: inset()` going to 50% from each side (320 ms); the eight characters rise 8 px and fade in, 40 ms apart. About 900 ms in all. The code is in the DOM and announced (`aria-live="polite"`) at 0 ms; "Copy code" is focusable at once. On Android, `navigator.vibrate(10)`. | Cover and code cross-fade in 150 ms. No movement. |
| 3.2 | **Petal confetti**, once, on the same success | 14 to 18 petals (not hundreds) released from the top edge of the modal over 400 ms; each falls 280 to 420 px in 1.6 to 2.4 s with a sideways sway (`translateX` plus or minus 24 px) and 180 to 540 degrees of rotation, fading in the last 20%. One run; DOM nodes removed afterwards. Petals never pass over the code. | No confetti. Three still petals rest beside the success tick. |
| 3.3 | **Twinkle** on the garland | Each bulb's glass goes opacity 1, 0.45, 0.9, 1 over 2.6 to 3.95 s (period = 2.6 + (k mod 4)·0.45), delay -(k·0.37 mod 3) s, so no two neighbours are in step. Paused off-screen. | All bulbs steady at full brightness. |
| 3.4 | **Bauble swing** on load and on scroll-in | A damped pendulum, once: 5, -3.5, 2, -1, 0 degrees over 2.6 s. | Still. |
| 3.5 | **Drifting petals** in the hero (Route A) | 5 to 7 petals at a time, 12 to 18 s per fall, each on its own lane through empty space (never across the headline or the tile); slow rotation; restart at a random lane. Stops while the redeem modal is open. | 3 to 5 petals fixed in place, as on the board. |
| 3.6 | **Advent door** | Hover or focus on a closed door: opens to -14 degrees in 300 ms and the caption shows the date. When a drop goes live: the leaf swings to -80 degrees in 700 ms and the inside brightens. The next door's lock has a slow ring pulse (2.4 s). | Opacity swap between closed and open. No pulse; a static orange ring marks the next door. |
| 3.7 | **1-2-3 progress** in the redeem flow | When a step completes its bauble turns from orange to gold with a tick (200 ms) and the next one lights with a soft glow; the wire between them fills with a gradient left to right (300 ms). OTP boxes take an orange bottom border as each digit lands. | Colours change instantly. |
| 3.8 | **CTA** | The corporate hover: lift 2 px, shine sweeps left to right once in 750 ms. Festive addition: one 14 px sparkle fades in and out at the right end as the sweep finishes. | Colour change only. |
| 3.9 | **"Validated" on the merchant dashboard** | A round stamp scales from 1.4 to 1 with -8 degrees of rotation (220 ms) and one burst draws around it (`stroke-dashoffset`, 500 ms), then fades. | The stamp simply appears. |
| 3.10 | **Burst** behind the tile (Route B, and the "banane" season) | Draws itself once on load over 900 ms, then stays as a still drawing at 35 to 50% opacity. | Shown drawn. |
| 3.11 | **Canopy parallax** | The canopy moves 6 px for a full hero scroll; near petals 12 px, far petals 3 px. Uses the same scroll handler as the app-showcase parallax fold. | No parallax. |
| 3.12 | **Water and ice** (Route C only) | Three wave layers translate sideways over 18, 24 and 32 s; ice cubes bob 6 px over 5 to 7 s. | Still. |

---

## 4. What to avoid

**Winter that is not there**
- Snow, snowflakes, frost, icicles, fir and holly, reindeer, sleighs, knitwear textures, mulled anything. It is 30 degrees (M1). Local malls do use fake snow (M6) and Singapore stages "snowfall" (C9); that is exactly the imported look this page should stand apart from.
- Any falling-particle loop that reads as snow. Petals are large, few, warm-coloured and rotate; white dots falling straight down are snow whatever they are called.
- Santa in any form, including a Santa hat on the logo or the coin, and "Bonhomme Noël" in copy (unverified, section 0.1). The southern-hemisphere examples that work use a plant and lights, not a character (C1, C5, C10); "Santa in shorts" is the caricature swap C1 warns against.

**Colour**
- Red plus green as a pair. The only reds are flamboyant vermilion and scarlet (hue 8 to 12 degrees, family of the brand orange) and at most one app-red `#D21820` bauble per viewport. The only greens are the deep ones (`#0C2A20` to `#40663C`), used as foliage or as a dark field. Never a bright Christmas green, never green text, never a green button.
- Festive colour must stay under about 15% of any light viewport (Route A budget). Orange remains the action colour: nothing festive is allowed to be more saturated than the CTA.
- Gold as text on white or peach (`#F9D25A` on `#FFF7F3` fails). Use `#8A6400` or keep gold for shapes.
- Raw pool cyan `#22B9DF` behind white text (2.3:1).
- The four Mauritian flag colours as decoration. On the corporate site they appear only in the small flag chip.

**Meaning**
- Religious imagery or wording: nativity, crosses, angels, a star over a stable, church silhouettes, "Christ" in copy. Christmas is a public holiday celebrated across communities (M6, M9); the page should be welcoming to everyone. Keep sparkles four-pointed so no star reads as a religious symbol.
- Alcohol cues. The deal is a mocktail: no champagne flutes, no clinking coupes, no "cheers" imagery that implies alcohol. "Alavot!" is fine as a word.
- Dressing the merchant. No baubles, ribbon or petals on the CocoChill photograph or logo; the tab and tag touch the card, not the picture.

**Clutter that costs conversions**
- Decoration inside the tile's text block, over the CTA, over form fields or inside the OTP step. The redeem flow is clean until the success moment.
- More than one lead motif per fold. Hero: canopy and baubles. Pre-sale: tier baubles. App showcase: nothing but a few petals at depth. Partners: doors. Close: one garland.
- A festive display typeface. "Zwaye Nwel" is set in Libre Baskerville bold italic like every other accent word.
- An advent grid with more doors than real deals, invented countdowns, or timers that reset (copy deck findings 4 and 5; D1's "feel addictive" caution).
- Weight. Whole festive layer: about 40 KB of inline SVG (defs 7.7, canopy 18, one garland 7.5, baubles, doors and bursts the rest) and 13 KB of CSS before compression, no Lottie, no video, no icon font, no extra image requests. If the canopy pushes the hero's first paint, load it after the tile.
- A dark first fold with a daylight photo pasted on it (Route B's trap).
- A layer that cannot be turned off. `data-season="off"` must leave a finished page for January.

---

## 5. Recommendation

1. **Build Route A, Flamboyant Noon.** It is the only route that is at once light like the corporate site, unmistakably Mauritian, and Christmas without borrowing anyone's winter.
2. The flamboyant is the island's own Christmas tree and its vermilion is 6 degrees of hue from PassPrivé orange, so the festive layer strengthens the brand colour instead of fighting it.
3. Take two things from Route B: the app's green-and-gold banner as the announcement ribbon, and night (navy to deep green, one garland, gold tag) for the code-reveal modal, the Black tier card and the closing merchant band.
4. Take one thing from Route C: "Christmas, served cold." as the tag line of Drop 01 only, with the lychee as a small secondary motif; do not tie the page to pool colours that Drop 02 may not share.
5. The same build runs to mid-January by flipping `data-season` from "nwel" to "banane" (baubles become spark bursts, "Zwaye Nwel" becomes "Bonn ane"), because the flamboyant is the New Year flower too.

### How Route A lays out down the page

| Fold | Ground | Festive element | Nothing else |
|---|---|---|---|
| Ribbon | app banner green | "Zwaye Nwel · Drop 01 is live · early members only", one sparkle | |
| 1 Hero | peach wash | canopy, two baubles, drifting petals, ribbon tab on the tile, Drops doors | no garland |
| Redeem modal | navy (corporate modal recipe) | 1-2-3 step baubles; on success the unwrap, the gold tag and one petal burst | clean until success |
| 2 Pre-sale | peach, Black card on night green | one tier bauble per card (green, blue, night with gold rim), coin hanging beside the price | no petals |
| 3 App showcase | white | a few petals at different depths in the parallax | no baubles |
| 4 Partners | peach | the advent door grid with blurred logos inside | |
| 5 Merchants | navy to night green | one garland along the top edge, form on a white card | |

### Open points

- A native Kreol speaker should sign off "Zwaye Nwel", "Bonn ane", "Alavot" and any use of "Banané".
- The number and dates of real Drops decide how many doors exist; the grid must not show more.
- A cleared CocoChill photograph (daylight for Route A) replaces the drawn placeholder.
- Confirm with the client that Santa-free and snow-free is acceptable; it is the core of the recommendation.
