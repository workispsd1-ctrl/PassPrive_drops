# PassPrivé corporate site: extracted design system

Source: https://business.passprive.com (fetched 2026-11-26). Everything below is quoted from the live stylesheets, the server HTML, the client JS bundle and computed styles measured in Chromium at a 1440 x 900 viewport. Where a value could not be found it says so. Values marked "measured" come from `getComputedStyle` / `getBoundingClientRect`; everything else is copied from the CSS source.

Files behind this document (all under the scratch directory):

| What | Path |
|---|---|
| Raw HTML of the 9 pages | `research/raw/*.html` |
| The three stylesheets, raw and one-rule-per-line | `research/raw/*.css`, `research/work/*.pretty.css` |
| Computed-style probe (all components, 9 pages) | `research/work/probe/probe.json` |
| Component close-up captures | `research/work/probe/*.png` (modal, tiers, waitlist, tags, collage, opportunity, footer ...) |
| Logo lockup (deliverable) | `assets/brand/logo-lockup.html`, `assets/brand/logo-lockup-orange.svg`, `-white.svg`, `-light.svg` |
| Extra assets pulled for this work | `assets/brand/ic-*.svg` (12 icons), `icon-customer/order/building/bank.png`, `aud-banks.png`, `aud-corporates.png`, `about-logo-glyph.svg`, `logo-glyph-mission.svg`, `mission-frame.svg` |

---

## 0. How the site is built (read this first)

There are three stylesheets and they are three generations of design. Only two are live.

| Layer | File | Status | Used by |
|---|---|---|---|
| `pp-*` "canvas" system | `/_next/static/css/18c554ac4a60277f.css` | LIVE, newest. A Figma export: absolutely positioned boxes on a 1440-unit canvas. | Header, footer, logo, Home, About, Vision & Mission |
| `.ppt` theme | same file, second half | LIVE. Re-skins the old generic classes (`.section-label`, `.btn`, `.mtc-card` ...). | Consumers, Merchants, Corporates, Institutions (banks), Platforms, Contact |
| Base "gold on black" site | `/_next/static/css/35dc13dcd75e1a0e.css` | Structural rules still apply to `.ppt` pages; its palette (gold `#C9A84C`, black `#0D0D0D`, DM Serif Display, Inter) is fully overridden. Do not copy its colours or fonts. | layout rules of `.ppt` pages, forms, footer skeleton |
| `hx-*` hero, `#navbar`, `.waitlist-cta` | `/_next/static/css/1ada3c7833310c87.css` | DEAD. No page uses an `hx-` class or `#navbar` (checked in all 9 HTML files). Poppins and Playfair Display belong to this dead layer. | nothing. The launch modal (`.launch-*`) in this file IS live. |

The scale unit. Every `pp-*` number is multiplied by one custom property:

```css
.pp{ --u: calc(min(var(--vw, 100vw), 1920px) / 1440); }   /* --vw is set by JS to documentElement.clientWidth in px */
@media (max-width:1099.98px){ .pp{ --u:1px } }
```

So at a 1440 viewport `--u` = 1px and every number below is a true pixel. Between 1100 and 1920 the whole composition scales like an image (0.764x at 1100, 1.333x at 1920, capped there). Below 1100 the canvas is abandoned for a normal flow layout (section 7). All recipes below are written at `--u` = 1px. To stay native, wrap sizes as `calc(N * var(--u))`.

`.ppt` pages do not scale: they use a normal `max-width:1200px` container and `clamp()` type.

Other global facts:

- `body{font-family:"DM Sans",system-ui,sans-serif; font-size:16px; line-height:1.6; color:#2c2842; background:#fff; overflow-x:hidden}`; `html{scroll-behavior:smooth}`; `*{box-sizing:border-box;margin:0;padding:0}`.
- Inside `.pp`: `font-optical-sizing:auto; font-variation-settings:"opsz" 14; line-height:normal; -webkit-font-smoothing:antialiased`. DM Sans is pinned to optical size 14 at every size on Home/About/Mission, header and footer. On `.ppt` pages optical sizing is automatic.
- Inside `.pp`, `em` is reset (`font-style:inherit;color:inherit`). On `.ppt` pages the base rule `em{font-style:italic;color:#ff4e08}` applies.
- `::selection{background:#ffd9c7;color:#0e192d}`; scrollbar 6px wide, track `#0e192d`, thumb `linear-gradient(#ff4e08,#0031d3)`, thumb radius 3px.
- Icons: Font Awesome Free 6.5.0 (solid) from jsDelivr on `.ppt` pages, footer and modal; Google Material Symbols exported as SVG (18px and 24px, filled `#FF4E08`) on Home; emoji characters as card icons on `.ppt` pages.
- Header is `position:absolute` (it scrolls away). Nothing on the site is sticky except the stats column on the Institutions page (`position:sticky; top:120px`).

---

## 1. Tokens

### 1.1 CSS custom properties that really exist

```css
/* .pp scope (18c554ac4a60277f.css) */
--u: calc(min(var(--vw, 100vw), 1920px) / 1440);
--pp-ink:#2c2842;  --pp-navy:#0e192d;  --pp-orange:#ff4e08;  --pp-blue:#0031d3;
--pp-serif:"Libre Baskerville",Georgia,serif;

/* :root as overridden by the live theme (the names are leftovers from the gold site; the values are the live ones) */
--gold:#ff4e08;  --gold-light:#ffa582;  --gold-dark:#e24400;
--dark:#0e192d;  --dark2:#14223d;  --dark3:#1b2b4a;
--warm:#fff7f3;  --white:#FFFFFF;  --text:#2c2842;  --text-muted:#5f5b70;
--border:rgba(14,25,45,.08);
--radius:24px;  --radius-sm:12px;
--shadow:0 12px 40px rgba(14,25,45,.08);
--shadow-lg:0 24px 70px rgba(14,25,45,.14);
--font-serif:"Libre Baskerville",Georgia,serif;
--font-sans:"DM Sans",system-ui,sans-serif;
--transition:all 0.3s cubic-bezier(0.4,0,0.2,1);
--pp-grad:linear-gradient(127.96deg,#ff4e08 7.59%,#0031d3 116.61%);
```

### 1.2 Colours

| Hex | Name in CSS | Role |
|---|---|---|
| `#ff4e08` | `--pp-orange`, `--gold` | Brand orange. Pill text, active role border, dashed stat border, stat numbers, serif accent words, links, solid orange stat cell, focus/selected states, gradient start |
| `#ff4800` | (literal) | Bottom stop of the logo tile / orange card / hub gradient; bottom of wordmark gradient |
| `#ffa582` | `--gold-light` | Peach. Top stop of tile and orange card gradient; accent text on navy (modal title em, badge text, tick marks on the dark tier) |
| `#e24400` | `--gold-dark` | Tick icons in lists on light cards |
| `#ffa371` | (literal) | Peach serif word and asterisk on navy pills |
| `#0031d3` | `--pp-blue` | Brand blue. Header CTA fill, gradient end, Mission tag, Privé Black price, blue outline frames |
| `#0028ad` | (literal) | Header CTA hover |
| `#2471b5` | (literal) | Mid blue solid stat cell |
| `#06549e` to `#6bb7eb` | (literal) | Blue card gradient (Corporates card, blue portrait cards) |
| `#0e5ca4` | (literal) | Blue lead text on the light grey card |
| `#2c2842` | `--pp-ink`, `--text` | Ink. Body text, hero line 1, chip text, nav links |
| `#0e192d` | `--pp-navy`, `--dark` | Navy. All h2/h3 on light, dark cards, dark stat cell, word pills, modal bottom, table head |
| `#14223d` | `--dark2` | Modal gradient top |
| `#1b2b4a` | `--dark3` | Declared, not seen in use |
| `#14305c` | (literal) | Second stop of navy panels (`linear-gradient(135deg,#0e192d,#14305c)`) |
| `#0b1424` | (literal) | Screen colour inside the CSS phone mock on Consumers |
| `#080808` | (literal) | Footer background; modal scrim is `rgba(8,8,8,.72)` |
| `#5f5b70` | `--text-muted` | Secondary text on `.ppt` pages |
| `#6b788b` / `#c5d1df` / `#9aa7bd` | (literal) | Muted body / heading / muted meta on navy cards |
| `#616161` | (literal) | Bio body copy |
| `#284237` | `.pp-hstat__green` | Dark green label under the first hero stat ("Active Users") |
| `#ffefe9` | (literal) | Hero wash (top of every page) |
| `#fff7f3` | `--warm` | Warm panel fill, icon discs, bio card |
| `#feefe9` | (literal) | Nav active pill |
| `#fff1ec` | (literal) | Secondary button hover fill; active role glow colour |
| `#e0baaa` | (literal) | Chip and pill hairline |
| `#e7dcdc` | (literal) | Role pill hairline |
| `#e9e9e9` | (literal) | Neutral hairline (nav pill on white pages, opportunity card, burger) |
| `#f0e4de` | (literal) | White card hairline on `.ppt` pages; `#f3e6e0` on mock widgets; `#ffc2a6` card hairline on hover |
| `#ffe6d6`, `#ffd9bf`, `#ffd2bd` | (literal) | Peach hairlines (warm panel, vision bullet rows, warm CTA bar) |
| `#f6f5f3` | (literal) | Light grey card (Institutions) |
| `#f8f7fc` | (literal) | Cool off-white: photo tile placeholder; opportunity card at 61% (`rgba(248,247,252,.61)`) |
| `#fafafd` | (literal) | Text on navy word pills |
| `#d7f0ff` | (literal) | Sky glow (hero and `.ppt` pages); `#daf1ff` blue bio card; `#eaf6ff` / `#cfe6fb` Privé Black tier fill and hairline; `#2a7bbb` blue bio outline |
| `#611b00` / `#004277` / `#14485d` | (literal) | Deep brown (Vision headline, bio lead) / deep blue (Mission headline) / teal-blue bio lead |
| `#16a34a`, `#f0fdf4`, `#bbf7d0` | (literal) | Positive: rate-up numbers, "pays for itself" note |
| `#dc2626`, `#fef2f2`, `#fecaca`, `#fca5a5` | (literal) | Negative / locked note / error text on dark |
| `#4ade80` | (literal) | Success text on dark |

White alphas on navy: text `.75 / .7 / .6 / .5 / .45 / .4 / .3`; fills `.03 / .04 / .05 / .06 / .08`; borders `.08 / .1 / .12`.

### 1.3 Gradients (exact)

| Use | Value |
|---|---|
| Primary CTA, badges ("Best Value", "Privé Plus", "20% OFF"), widget buttons | `linear-gradient(127.96deg,#ff4e08 7.59%,#0031d3 116.61%)` (`--pp-grad`; the hero button writes `7.5896%`). `.pp-btn--gradient` uses `126.21deg` with the same stops. Because the blue stop sits at 116.61% the button ends violet, never pure blue. |
| Hero serif line (text fill) | `linear-gradient(-61.917deg,#0031d3 17.764%,#ff4e08 42.692%)` + `background-clip:text; color:transparent`. Orange everywhere except the bottom-right corner of the text box, which turns violet-blue. |
| Page-hero serif em on `.ppt` pages | `linear-gradient(-61.917deg,#0031d3 8%,#ff4e08 52%)`, text-clipped |
| "early members" | `linear-gradient(90deg,#ff4e08,#0031d3)`, text-clipped |
| Logo tile, orange audience card, collage hub | `linear-gradient(180deg,#ffa582 63.765%,#ff4800)` |
| Logo wordmark | `linear-gradient(180deg,#ffa582,#ff4800)`, text-clipped |
| Home hero background | `linear-gradient(0deg,#fff,#ffefe9)` |
| `.ppt` page top wash (`::before`, 780px tall) | `url(/figma/swirl.svg) no-repeat -140px 380px/560px auto, linear-gradient(180deg,#ffefe9,rgba(255,239,233,0))` |
| `.ppt` sky glow (`::after`, 640px circle at top:-140px right:-180px) | `radial-gradient(circle at 35% 35%,rgba(215,240,255,.95),rgba(215,240,255,0) 65%)` |
| Mission hero | `linear-gradient(180deg,rgba(255,78,8,.8),#fff 45%,#fff)` |
| Blue card | `linear-gradient(180deg,#06549e,#6bb7eb)` |
| Peach portrait card | `linear-gradient(180deg,#ffa872,#fff7f2)` |
| Navy panels (CTA bars, cashback maths banner) | `linear-gradient(135deg,#0e192d,#14305c)`; contact panel `140deg` |
| Orange glow on navy panels | `radial-gradient(circle,rgba(255,78,8,.45),rgba(255,78,8,0) 65%)` 420px (CTA bars); `.35` at 460px (maths banner); `.32` at 520px (contact) |
| Launch modal | `radial-gradient(120% 90% at 50% -10%,rgba(255,78,8,.18),transparent 60%), linear-gradient(180deg,#14223d,#0e192d)` |
| Privé Black tier card | `linear-gradient(160deg,#eaf6ff,#fff 70%)` |
| Warm CTA bar / highlight card | `linear-gradient(135deg,#fff7f3,#ffefe9)` / `linear-gradient(135deg,#fff7f3,#fff)` |
| Glow behind mock widgets | `radial-gradient(circle at 40% 40%,rgba(255,165,130,.45),rgba(255,165,130,0) 70%)` + `filter:blur(10px)`; blue version `rgba(107,183,235,.45)` |
| Button shine sweep | `linear-gradient(110deg,transparent 30%,rgba(255,255,255,.38) 50%,transparent 70%)` |
| Success tick disc | `linear-gradient(135deg,#ff4e08 0,#ffa582 100%)` |

### 1.4 Radii

| px | Where |
|---|---|
| 100 / 75 / 999 | All pills: nav 100, nav links 75, header CTA 75, `pp-btn` 75, `.btn` 100, role pills 100, category pills 100, waitlist 100, word pills 75, badges 999/100 |
| 9 (8 for the flag and icon chips) | Section chips |
| 9.312 | Logo tile at 39px (= 23.9% of the tile) |
| 12 (`--radius-sm`) | Inputs, toggle buttons, widget buttons, deal cards in the phone mock |
| 14.696 | Dashed stat chips |
| 16 | Maths-banner steps, Vision bullet rows |
| 24 (`--radius`) | Stats bento cells, modal, option buttons, cashback table, stat cards |
| 28 | White cards on `.ppt` pages (tier cards, extra cards, mock widgets) |
| 29.929 on two opposite corners | Photo tiles in the audience quad; 20.95 on the label tab's inner corner |
| 30 | Opportunity card |
| 32 | Audience cards, portrait cards, navy CTA bars, maths banner, warm panel |
| 36 | Contact panel, CSS phone mock (inner screen 28) |
| 45 | Orange team banner |
| 60 | Bio cards and hairline outline frames |
| 4 | Vision / Mission tag blocks |
| 6 / 8 | Deal badge / small notes inside tier cards |

### 1.5 Shadows

| Value | Where |
|---|---|
| `0 12px 40px rgba(14,25,45,.08)` | `--shadow`: cashback table |
| `0 24px 70px rgba(14,25,45,.14)` | `--shadow-lg`: modal (plus `0 0 0 1px rgba(255,255,255,.02) inset`) |
| `0 6px 24px rgba(14,25,45,.05)` | White cards at rest on `.ppt` pages |
| `0 22px 50px rgba(255,78,8,.14)` | Those cards on hover (orange-tinted) |
| `0 3px 14.25px rgba(0,0,0,.11)` | White cells in the stats bento (coloured cells have no shadow) |
| `0 3px 8.25px rgba(0,0,0,.14)` | 44px white icon discs (feature list) |
| `0 4px 12px rgba(255,78,8,.12)` | 56px warm icon discs on `.ppt` cards |
| `filter:drop-shadow(0 3px 1.5px rgba(0,0,0,.25))` | The white waitlist capsule (a tight, hard shadow) |
| `filter:drop-shadow(0 3px 7.5px #fff1ec)` | Active role pill |
| `0 10px 28px rgba(255,78,8,.28)` | Gradient `.btn` at rest; hover `0 16px 38px rgba(0,49,211,.26)` |
| `0 6px 18px rgba(255,78,8,.18)` | `pp-btn` hover |
| `0 6px 18px rgba(255,78,8,.06)` | Section chip on `.ppt` pages (Home chips have no shadow) |
| `0 6px 16px rgba(255,78,8,.3)` | "Best Value" / "Most Popular" tag |
| `0 26px 60px rgba(14,25,45,.12)` | Floating mock widgets |
| `0 30px 70px rgba(14,25,45,.28), inset 0 0 0 1px rgba(255,255,255,.06)` | CSS phone mock |
| `0 30px 70px rgba(14,25,45,.25)` | Contact panel |
| `0 24px 56px rgba(14,25,45,.3)` | Navy tier card hover |
| `0 0 0 3px rgba(255,78,8,.18)` | Selected option ring |
| `0 16px 40px rgba(14,25,45,.12)` | Mobile nav dropdown |
| `0 10px 24px rgba(120,40,10,.25)` | Team face circles on orange |
| `0 8px 30px rgba(255,78,8,.45)` | Success tick disc in the modal |

### 1.6 Spacing rhythm, container and margins at 1440

Home (`pp` canvas, measured):

| Thing | Value |
|---|---|
| Canvas | 1440 wide, centred (`margin-inline:auto`) |
| Content column | x = 120, width 1200 (120px side margins) |
| Header | 84 high (87 on About and Mission). Logo at x = 48, nav pill 907 x 52 centred at y = 16, CTA at x = 1219 (172.4 x 52, right edge 48.6 from the viewport edge) |
| Hero | 800 high. Tag row y = 143.63 (42 high). Text block x = 120, y = 244.88, width 656. Phone window x = 863.5, y = 203.63, 387 x 462. Stat row x = 848, y = 675.63, 470 x 76 |
| Hero split | 656 text / 72 gutter / 470 visual inside the 1200 column = 54.7% / 6% / 39.2%. The site's own hero is already very close to a 60 / 40 split |
| Hero vertical gaps | title to paragraph 18; text to role pills 28; that group to the CTA capsule 40 |
| Section flow | first chip sits 48 below the hero; 100 between sections; chip to heading block 32; heading to content 48 |
| Audience cards | 4 x 268 wide, 308 high, gap 40 |
| "Missing link" block | heading 371.25 + gap 89 + paragraph 646.5; then feature list 312 + gap 148 + photo quad 740 |
| Opportunity block | card 412 + gap 45 + stats bento 728 (cells 360 x 120, gap 8) |
| Footer | 368 high, inner container 1072 wide (x = 184) |
| Small gaps in use | 4, 7.5, 8, 12, 15, 18, 20, 24, 28, 36, 40, 45, 48 |

`.ppt` pages: `.container{max-width:1200px;margin:0 auto;padding:0 24px}` so content is 1152 wide at x = 144. Section padding `150px 0 110px` (112 / 80 at 900 and below). Chip to title 26 (`margin-bottom`), title to intro 22, intro to content 60. Card grids gap 24 (tiers) or 20; feature rows `gap:60px; padding:50px 0` separated by a `1px solid rgba(14,25,45,.08)` rule; card padding 28, `32px 24px` (tier) or `32px 28px`; banner padding `44px 48px`; CTA bar padding `36px 44px`.

### 1.7 Breakpoints

| Query | Effect |
|---|---|
| `min-width:1100px` (implicit) | `pp` canvas, scaled by `--u` up to 1920 |
| `max-width:1099.98px` | `pp` canvas becomes flow layout, `--u:1px`, column `max-width:760px; padding:0 24px`; burger menu; decorative glows, swirls and outlines hidden |
| `max-width:639.98px` | `pp` single column, 16px gutters |
| `max-width:1100px` | `.ppt`: 4-up grids go 2-up |
| `max-width:900px` | `.ppt`: section padding 112/80, rows stack, tier grid 1 column |
| `max-width:640px` | `.ppt`: CTA bars stack and centre, form rows 1 column, feature text centred |
| `max-width:480px` | `.container` padding 18px; modal padding `34px 24px 28px`, modal title 1.7rem |

---

## 2. Typography

### 2.1 Families and loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Libre+Baskerville:ital,wght@0,400..700;1,400..700&display=swap" rel="stylesheet">
```

(The site's own link also requests DM Serif Display, Inter 300 to 800, Playfair Display and Poppins. Of those only Inter is rendered, and only in the footer.)

| Family | Role | Notes |
|---|---|---|
| DM Sans (variable, opsz 9 to 40, wght 100 to 1000) | Everything sans: UI, body, headlines, numbers | Weights in use: 400, 500, 600, 700, 800, 900. `"opsz" 14` forced inside `.pp`. `line-height:normal` computes to 1.302 x font-size |
| Libre Baskerville (variable, wght 400 to 700, roman and italic) | The accent voice: always italic on light pages; roman 700 only in the modal title | `line-height:normal` computes to 1.24. CSS sometimes asks for 800; the font tops out at 700 |
| Inter 400 / 700 | Footer only (`#footer.pp-footer{font-family:Inter,system-ui,sans-serif}`) | |
| Font Awesome 6 Free 900 | Icons on `.ppt` pages, footer phone, modal close | |

### 2.2 Roles (px at 1440; colour as hex)

| Role | Selector | Family | Size | Weight | Line-height | Letter-spacing | Colour |
|---|---|---|---|---|---|---|---|
| Hero line 1 | `.pp-home-hero__title-1` | DM Sans | 48 | 800 | 75px | normal | `#2c2842`; `white-space:nowrap; margin-bottom:-4.5px` |
| Hero line 2 (serif italic gradient) | `.pp-home-hero__title-2` | Libre Baskerville italic | 64 | 700 | 75px | normal | gradient `-61.917deg, #0031d3 17.764%, #ff4e08 42.692%`, text-clipped |
| Page hero h1 on `.ppt` pages | `.ppt .section-title` | DM Sans | `clamp(30px,3.3vw,48px)` = 47.52 | 600 | 1.18 (56.07) | -0.01em (-0.475) | `#0e192d` |
| ...its serif second line | `.ppt .section-title em` | Libre Baskerville italic | same | 700 | same | same | gradient `-61.917deg, #0031d3 8%, #ff4e08 52%` |
| h2 (section heading) | `.pp-h2` | DM Sans | 36 | 600 | normal (47) | normal | `#0e192d` |
| h2 serif accent | `.pp-serif-accent` | Libre Baskerville italic | 36 | 600 | normal | normal | `#ff4e08` (flat orange, no gradient) |
| h2 sans accent | `.pp-whatsapp` | DM Sans italic | 36 | 700 | normal | normal | `#ff4e08` |
| Sub-section title on `.ppt` pages (centred) | `.mtc-title`, `.extras-title`, `.cr-title`, `.tiers-title` | DM Sans | `clamp(22px,2vw,28px)` = 28 | 600 | 1.6 (44.8); `.extras-title` 1.2 | normal | `#0e192d` |
| Feature heading on `.ppt` pages | `.ppt .feature-text h3` | DM Sans | `clamp(26px,2.6vw,36px)` = 36 | 600 | 1.2 (43.2) | normal | `#0e192d` |
| h3 (card title) | `.pp-reality__text h3` | DM Sans | 22 | 800 | normal (29) | normal | `#c5d1df` on navy, `#fff` on orange / blue, `#0e192d` on grey |
| Card title, small | `.extra-card h4`, `.cb-content h4` | DM Sans | 16 | 700 | 1.2 | normal | `#0e192d` |
| Card label title | `.pp-opp-card__title` | DM Sans | 24 | 900 | normal | normal | `#2c2842` |
| Body, hero paragraph | `.pp-home-hero__sub` | DM Sans | 16 | 500 (strong 700) | normal (21) | normal | `#2c2842`; width 582.75 |
| Body, large | `.pp-link-row__desc`, `.pp-reality__text p`, `.pp-about-lede` | DM Sans | 18 | 400 | normal (24) | normal | `#2c2842` (card-specific on colour) |
| Intro paragraph on `.ppt` pages | `.ppt .section-intro` | DM Sans | 18 | 400 | 1.6 (28.8) | normal | `#2c2842`; `max-width:680px` |
| Body on `.ppt` pages | `p` | DM Sans | 16 | 400 | 1.75 (28) | normal | `#5f5b70` |
| Card body on `.ppt` pages | `.extra-card p` | DM Sans | 13.76 (.86rem) | 400 | 1.75 | normal | `#5f5b70` |
| Lede (Mission) | `.pp-mission-hero__lede` | DM Sans | 28 | 400 (strong 600) | normal (37) | normal | `#2c2842` |
| Chip | `.pp-chip` | DM Sans | 18 | 400 | normal | normal | `#2c2842` |
| Chip on `.ppt` pages | `.ppt .section-label` | DM Sans | 16 | 400 | 1.6 | 0 | `#2c2842` |
| Category pill | `.pp-pill` | DM Sans | 18 | 400 | normal | normal | `#ff4e08` |
| Role pill | `.pp-role` | DM Sans | 18 | 400 | normal | normal | `#2c2842`; active / hover `#ff4e08` |
| Small tag pill on `.ppt` pages | `.ppt .feature-tag` | DM Sans | 15 | 500 | 1.6 | 0 | `#ff4e08` |
| Nav link | `.pp-nav a` | DM Sans | 16 | 400 (current 500) | normal | normal | `#2c2842`; hover / current `#ff4e08` |
| Header CTA | `.pp-header__cta` | DM Sans | 16.5 | 600 | normal | normal | `#fff` on `#0031d3` |
| Button, canvas pages | `.pp-btn`, `.pp-waitlist__btn` | DM Sans | 18 | 700 | normal | normal | `#fff`, or `#ff4e08` for the outline button |
| Button, `.ppt` pages and modal | `.btn` | DM Sans | 15.2 (.95rem) | 700 | 1.6 | normal | `#fff` / `#ff4e08` |
| CTA side note, sans half | `.pp-waitlist__special` | DM Sans italic | 20 | 500 | normal | normal | `#2c2842` |
| CTA side note, serif half | `.pp-waitlist__early` | Libre Baskerville italic | 20 | 500 | normal | normal | gradient `90deg, #ff4e08, #0031d3` |
| Stat number, hero chip | `.pp-hstat strong` | DM Sans | 32 | 700 | 45.926px | normal | `#ff4e08` |
| Stat label, hero chip | `.pp-hstat span` | DM Sans | 12 | 500 | normal | normal | `#2c2842` (first one `#284237`) |
| Stat number, bento | `.pp-stats__cell strong` | DM Sans | 44 | 900 | normal (58) | normal | `#fff` on navy / orange / blue; `#ff4e08` or `#0e192d` on white |
| Stat label, bento | `.pp-stats__cell span` | DM Sans | 16 | 400 | 21px | normal | inherits the cell colour |
| Stat number, small card | `.ppt .bank-stat .bs-num` | DM Sans | 28.8 (1.8rem) | 900 | 1.6 | normal | `#fff` |
| Feature list row | `.pp-features li` | DM Sans | 16 | 600 | normal | normal | `#0e192d` |
| Word pill, sans | `.pp-word` | DM Sans | 24 | 600 | normal | normal | `#0e192d`, or `#fafafd` when filled |
| Word pill, serif | `.pp-word--serif`, `.pp-word--peach` | Libre Baskerville italic | 24 | 600 | normal | normal | `#ff4e08`; `#ffa371` on navy |
| Photo label (caption) | `.pp-collage__label` | DM Sans | 15.962 | 500 | normal | 2.3943px (.15em), capitals typed in the HTML | `#fff` on `rgba(0,0,0,.49)` |
| Eyebrow on navy | `.smb-label`, `.pcta-tag` | DM Sans | 12.8 / 11.52 | 700 | 1.6 | .1em, uppercase | `#ff4e08` |
| Modal badge | `.launch-badge` | DM Sans | 11.52 (.72rem) | 700 | 1.6 | .12em, uppercase | `#ffa582` |
| Modal title | `.launch-title` | Libre Baskerville roman (em italic) | 32 (2rem) | 700 | 1.08 | normal | `#fff`, em `#ffa582` |
| Serif line on navy | `.smb-title` | Libre Baskerville italic | 28.8 (1.8rem) | 400 | 1.6 | normal | `#fff` |
| Tier name | `.mtc-badge` / `.tier-name` | Libre Baskerville italic | 16.8 / 25.6 | 700 | 1.6 | normal | `#2c2842` / `#0e192d`; `#fff` on the navy tier |
| Tier price | `.mtc-price` | DM Sans | 16.8 (1.05rem) | 800 | 1.2 | normal | `#0e192d`; `#fff` on navy; `#0031d3` on Privé Black; old price `.82em` 500 line-through muted |
| Form label on navy | `.form-group label` | DM Sans | 13.12 (.82rem) | 600 | 1.6 | normal | `rgba(255,255,255,.7)` |
| Input text | `.form-group input` | DM Sans | 14.4 (.9rem) | 400 | normal | normal | `#fff`, placeholder `rgba(255,255,255,.3)` |
| Caption / footnote | `.mtc-footnote`, `.cr-footnote` | DM Sans | 12.48 (.78rem) / 12.8 | 400 | 1.75 / 1.6 | normal | `#5f5b70` |
| Fine print on navy | `.launch-fineprint` | DM Sans | 12.16 (.76rem) | 400 | 1.5 | normal | `rgba(255,255,255,.4)`, centred |
| Tracked caps note on orange | `.pp-team-banner__note` | DM Sans | 15 | 500 | normal | .32em, uppercase | `rgba(255,255,255,.85)` |
| Footer column title | `.fl-title` | Inter | 10.4 | 700 | 14.6px | .1em, uppercase | `rgba(255,255,255,.4)` |
| Footer link / tagline / legal | `.fl-col a` / `.footer-brand p` / `.footer-bottom p` | Inter | 12.6 / 12.7 / 11.9 | 400 | 17.6px / 22.4px / normal | normal | `rgba(255,255,255,.5)` / `.45` / `.3` |

Pattern to copy: every big heading is two lines. Line 1 is DM Sans in ink or navy; line 2 is Libre Baskerville italic in orange (gradient on page heroes, flat `#ff4e08` on section h2s). There is no uppercase tracked eyebrow on light backgrounds anywhere on the live pages: the label above a heading is always a chip.

---

## 3. Component recipes

Declarations are copied from the stylesheet with `calc(N * var(--u))` resolved to N px. They can be pasted into `style=""` attributes. Hairlines: the source uses `.375px`, `.5px` and `.75px` border widths. Chromium at device pixel ratio 1 paints them as 1px (computed `1px`); on retina screens they are true hairlines. Use the fractional value to match.

Checked: `research/work/recipe-test/test.html` rebuilds the hero text column and stat chips from recipes 3.4 to 3.9 using nothing but `style=""` attributes. Diffed against the live 1440 screenshot, the mean absolute pixel difference over the text column is 0.39 out of 255 (side by side in `research/work/recipe-test/compare.png`). The other recipes were copied the same way but not re-rendered.

### 3.1 Header

```css
/* <header> */        position:absolute; top:0; left:0; right:0; z-index:100;          /* not sticky, not fixed, transparent over the hero */
/* inner */           position:relative; width:1440px; height:84px; margin-inline:auto; /* 87px on About / Mission; About header has background:#fff */
/* logo link */       position:absolute; left:48px; top:50%; transform:translateY(-50%); display:flex; margin-top:1.88px;
```

### 3.2 Nav pill

```css
/* <nav> on Home and all .ppt pages */
position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:907px; height:52px; margin-left:.25px;
border-radius:100px; background:rgba(255,255,255,.52); border:1px solid #fff;
/* <nav> on About: width:896px; border:.75px solid #e9e9e9; no fill.  On Mission (over orange): background:#fff; border:1px solid #e9e9e9 */

/* <ul> */            display:flex; align-items:center; justify-content:center; gap:12px; height:100%; padding:0; list-style:none;
/* <a> */             display:block; padding:8px 16px; border-radius:75px; font-size:16px; line-height:normal; color:#2c2842; white-space:nowrap;
                      transition:color .2s ease, background-color .2s ease;
/* <a>:hover */       color:#ff4e08;
/* <a aria-current="page"> */ background:#feefe9; color:#ff4e08; font-weight:500;
```

Items, in order: About Us, Vision & Mission, Consumers, Merchants, Corporates, Institutions, Platforms.

### 3.3 Header CTA ("Partner With Us")

```css
position:absolute; left:1219px; top:50%; transform:translateY(-50%); margin-top:2px;
display:flex; align-items:center; height:52px; padding:0 24px; border-radius:75px;
background:#0031d3; color:#fff; font-weight:600; font-size:16.5px; white-space:nowrap; transition:background-color .2s ease;
/* :hover */ background:#0028ad;
```

The header CTA is the only solid-blue button on the site. No shadow.

### 3.4 Chips (section labels) and the flag chip

```css
/* .pp-chip : "The Mauritius Reality", "One Platform. Four Audiences." (42px high) */
display:inline-flex; align-items:center; justify-content:center; gap:8px; width:fit-content; padding:8px 16px;
background:#fff; border:.375px solid #e0baaa; border-radius:9px; font-size:18px; color:#2c2842; white-space:nowrap;

/* flag chip "#1 Savings App": same, with */ border-radius:8px;   /* + <img> flag 27 x 18, object-fit:cover */
/* icon chip (Mission, paper plane): same, with */ border-radius:8px;   /* + <img> 28 x 28, chip is 46px high */

/* .ppt .section-label : "For Consumers", "Let's Talk" (43.6px high) */
display:inline-flex; align-items:center; width:auto; margin-bottom:26px; padding:8px 16px;
background:#fff; border:.5px solid #e0baaa; border-radius:9px; box-shadow:0 6px 18px rgba(255,78,8,.06);
font-size:16px; font-weight:400; letter-spacing:0; text-transform:none; color:#2c2842;
```

### 3.5 Category pills (Dining, Retail, Hotels, Adventures, Payments, Loyalty)

```css
/* row holding flag chip + pill group */ display:flex; align-items:center; gap:20px;
/* pill group */                        display:flex; gap:12px;
/* .pp-pill (42px high) */
display:inline-flex; align-items:center; gap:8px; padding:8px 16px;
background:rgba(255,255,255,.23); border:.375px solid #e0baaa; border-radius:100px;
font-size:18px; color:#ff4e08; white-space:nowrap;
/* icon */ width:18px; height:18px;   /* Material Symbols SVG, fill #FF4E08: restaurant, sell, hotel, theater_comedy, credit_card, cards_star */

/* .ppt .feature-tag : smaller orange pill used above feature headings */
display:inline-block; padding:8px 16px; font-size:15px; font-weight:500; letter-spacing:0; text-transform:none;
background:rgba(255,255,255,.7); border:.5px solid #e0baaa; border-radius:100px; color:#ff4e08; margin-bottom:16px;
```

### 3.6 Hero h1 (two spans) and paragraph

```css
/* <h1> */   display:flex; flex-direction:column;
/* span 1 */ margin-bottom:-4.5px; font-family:"DM Sans",system-ui,sans-serif; font-weight:800; font-size:48px; line-height:75px;
             color:#2c2842; white-space:nowrap;
/* span 2 */ font-family:"Libre Baskerville",Georgia,serif; font-weight:700; font-style:italic; font-size:64px; line-height:75px;
             background:linear-gradient(-61.917deg,#0031d3 17.764%,#ff4e08 42.692%);
             -webkit-background-clip:text; background-clip:text; color:transparent;
/* <p> */    width:582.75px; font-weight:500; font-size:16px; color:#2c2842;       /* brand name wrapped in <strong> (700) */
/* stack */  h1 + p: flex column gap:18px;  that + role pills: gap:28px;  that + CTA capsule: gap:40px;  whole block width:656px
```

On the live page span 2 wraps to two lines inside 656px, so the hero heading is three lines tall (75 + 150).

### 3.7 Role pills ("I'm a Merchant" ...)

```css
/* row */  display:flex; align-items:center; gap:12px;
/* pill (50px high) */
padding:12px 21px; border-radius:100px; border:.75px solid #e7dcdc; background:rgba(255,255,255,.45);
font-size:18px; color:#2c2842; white-space:nowrap; transition:border-color .2s ease, color .2s ease;
/* :hover and active */ border-color:#ff4e08; color:#ff4e08;
/* active only */       background:#fff; filter:drop-shadow(0 3px 7.5px #fff1ec);
```

### 3.8 The CTA pair: "Join Early Waitlist" + "Special benefits early members"

One white capsule; the gradient button is its left end, the italic note sits to the right inside the same capsule.

```css
/* capsule (656 x 56) */
position:relative; display:flex; align-items:center; width:100%; height:56px; border-radius:100px; background:#fff;
filter:drop-shadow(0 3px 1.5px rgba(0,0,0,.25));

/* button (276.7 x 56) */
display:inline-flex; align-items:center; justify-content:center; gap:8px; height:56px; padding:0 44px; border-radius:100px;
background:linear-gradient(127.96deg,#ff4e08 7.5896%,#0031d3 116.61%);
color:#fff; font-weight:700; font-size:18px; white-space:nowrap;
/* icon after the label */ width:24px; height:24px;   /* white filled circle with a right arrow: Material Symbols arrow_circle_right */

/* note */
position:absolute; left:290.25px; top:14.46px; display:flex; align-items:center; gap:8px;
/* star badge image */ width:26px; height:24px; object-fit:cover;     /* glossy orange disc with a cream star */
/* text wrapper */     display:inline-grid; font-size:20px; white-space:nowrap;   /* both <em> share grid-area:1/1 */
/* "Special benefits" */ grid-area:1/1; font-style:italic; font-weight:500; color:#2c2842;
/* "early members" */    grid-area:1/1; margin-left:165.76px; font-family:"Libre Baskerville",Georgia,serif; font-style:italic; font-weight:500;
                         background:linear-gradient(90deg,#ff4e08,#0031d3); -webkit-background-clip:text; background-clip:text; color:transparent;
```

No hover rule exists for this button in the CSS. Its link target is `https://waitlist.passprive.com/`.

Other button recipes on the site:

```css
/* .pp-btn (About page pair, 260 x 56) */
display:flex; align-items:center; justify-content:center; gap:7.5px; height:56px; padding:0 45px; border-radius:75px;
font-weight:700; font-size:18px; white-space:nowrap; transition:transform .2s ease, box-shadow .2s ease;
/* --gradient */ color:#fff; background:linear-gradient(126.21deg,#ff4e08 7.5896%,#0031d3 116.61%);
/* --outline */  color:#ff4e08; border:.75px solid #ff4e08; background:#fff;
/* :hover */     transform:translateY(-2px); box-shadow:0 6px 18px rgba(255,78,8,.18);

/* .btn .btn-primary (.ppt pages and modal; 56.3px high) */
position:relative; isolation:isolate; overflow:hidden; display:inline-flex; align-items:center; gap:8px;
padding:15px 30px; border:none; border-radius:100px; font-family:"DM Sans",system-ui,sans-serif; font-size:.95rem; font-weight:700;
text-decoration:none; white-space:nowrap; cursor:pointer; transition:all .3s cubic-bezier(.4,0,.2,1);
background:linear-gradient(127.96deg,#ff4e08 7.59%,#0031d3 116.61%); color:#fff; box-shadow:0 10px 28px rgba(255,78,8,.28);
/* :hover */  transform:translateY(-2px); box-shadow:0 16px 38px rgba(0,49,211,.26);
/* ::after */ content:""; position:absolute; inset:0; z-index:-1; transform:translateX(-120%); transition:transform .75s ease;
              background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.38) 50%,transparent 70%);
/* :hover::after */ transform:translateX(120%);
/* .btn-secondary */ background:#fff; color:#ff4e08; border:1px solid #ff4e08;      /* :hover background:#fff1ec */
/* .btn-full */      width:100%; justify-content:center;
/* :disabled */      opacity:.7; cursor:not-allowed; transform:none; box-shadow:none;
```

### 3.9 Dashed stat chips (50K+ / 200+ / MUR 65M)

```css
/* row (470 x 76) */ display:flex; align-items:center;
/* chip */
display:flex; flex-direction:column; align-items:center; justify-content:center;
width:134px; height:76px; padding:8px 4px;                 /* the "MUR 65M" chip is width:168px */
background:#fff; border:.75px dashed #ff4e08; border-radius:14.696px; text-align:center;
/* number */ margin-bottom:-4px; font-weight:700; font-size:32px; line-height:45.926px; color:#ff4e08; white-space:nowrap;
/* label */  font-weight:500; font-size:12px; color:#2c2842; white-space:nowrap;     /* first label uses color:#284237 */
/* connector between chips */
flex-shrink:0; width:17px; height:1px; background:url(/figma/stat-connector.svg) 50%/100% 100% no-repeat;
```

The connector SVG is an 18 x 0.75 dashed stroke: `<path d="M0 .375H2.25M18 .375H15.75M6.75 .375H11.25" stroke-width=".75" stroke="#FF4E08"/>`. The row overlaps the bottom of the phone: the phone window ends at y = 665.63 and the chips start at y = 675.63, so the phone appears to stand on the chips.

### 3.10 The four audience cards

```css
/* row */  display:flex; gap:40px;
/* card */ position:relative; flex-shrink:0; width:268px; height:308px; border-radius:32px; overflow:hidden;
/* icon */ position:absolute; left:24px; top:28.5px; width:36px; height:36px; object-fit:cover;   /* 42px on the Merchants card */
/* text */ position:absolute; left:24px; top:112.5px; width:220px; display:flex; flex-direction:column; gap:15px;  /* top: 118 / 112 / 106 on cards 2 / 3 / 4 */
/* h3 */   font-weight:800; font-size:22px;
/* p */    font-size:18px;

/* 1 Consumers */    background:#0e192d;                                    h3 #c5d1df;  p #6b788b;  lead span #fff
/* 2 Merchants */    background:linear-gradient(180deg,#ffa582 63.765%,#ff4800); color:#fff;   lead span #0e192d
/* 3 Corporates */   background:linear-gradient(180deg,#06549e,#6bb7eb);          color:#fff;   lead span #0e192d
/* 4 Institutions */ background:#f6f5f3;                                    color:#0e192d;     lead span #0e5ca4
```

Each paragraph is two-tone: the first clause sits in a `<span>` in the stronger colour, the rest in the weaker one. No border, no shadow, no hover rule.

### 3.11 Photo quad with centre glyph

```css
/* wrapper */ position:relative; flex-shrink:0; width:740px; height:291.062px;
/* tile */    position:absolute; display:block; width:359.151px; height:134.682px; overflow:hidden; background:#f8f7fc;
/* positions */ TL left:0; top:0;      TR left:380.85px; top:0;      BL left:0; top:156.38px;      BR left:380.85px; top:156.38px;   /* 21.7px gutters */
/* radii */     TL and BR: border-radius:29.929px 0 29.929px 0;       TR and BL: border-radius:0 29.929px 0 29.929px;
/* photo */     position:absolute; transition:transform .4s ease;     /* cropped by percentages, e.g. left:-.13%; top:-26.67%; width:100.26%; height:178.33% */
/* tile:hover photo */ transform:scale(1.04);

/* label tab */
position:absolute; padding:7.482px 14.965px; background:rgba(0,0,0,.49);
font-weight:500; font-size:15.962px; letter-spacing:2.3943px; color:#fff; white-space:nowrap;      /* capitals typed in the HTML */
/* tab placement */ TL tile: left:0; bottom:0; border-radius:0 20.95px 0 0;      TR tile: right:0; bottom:0; border-radius:20.95px 0 0 0;
                    BL tile: left:0; top:0;    border-radius:0 0 20.95px 0;      BR tile: right:0; top:0;    border-radius:0 0 0 20.95px;  /* BR wraps: width:214.494px; white-space:normal */

/* hub: white ring */  position:absolute; left:304.53px; top:80.06px; width:131.689px; height:131.689px; background:#fff; border-radius:50%; overflow:hidden;
/* hub: orange disc */ position:absolute; left:50%; top:50%; width:107.745px; height:107.745px; transform:translate(-50%,-50%);
                       border-radius:50%; background:linear-gradient(180deg,#ffa582 63.765%,#ff4800);
/* glyph in the disc */ position:absolute; left:19.52px; top:16.14px; width:68.777px; height:74.758px;      /* /figma/hub-glyph.svg = logo glyph at 2.69x */
```

Each tile is a link to its audience page. The tabs hug the horizontal gutter on the outer edges, so the four words frame the hub.

Feature list that sits left of the quad:

```css
/* <ul> */  display:flex; flex-direction:column; gap:36px; width:312px;
/* <li> */  display:flex; align-items:center; gap:24px; font-weight:600; font-size:16px; color:#0e192d; white-space:nowrap;
/* disc */  display:flex; align-items:center; justify-content:center; flex-shrink:0; width:44px; height:44px; border-radius:100px;
            background:#fff; box-shadow:0 3px 8.25px rgba(0,0,0,.14);          /* 24px Material Symbols outline icon, fill #FF4E08 */
```

### 3.12 Stats bento

```css
/* grid (728 x 376) */
display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); grid-template-rows:repeat(3,minmax(0,1fr)); gap:8px;
flex-shrink:0; width:728px; height:376px;
/* cell (360 x 120) */
display:flex; align-items:center; padding-left:36px; border-radius:24px; overflow:hidden;
background:#fff; color:#0e192d; box-shadow:0 3px 14.25px rgba(0,0,0,.11);
/* cell > div */ display:flex; flex-direction:column; width:278.25px; margin-top:2.5px;
/* number */     font-weight:900; font-size:44px; line-height:normal;
/* label */      font-size:16px; line-height:21px;

/* variants */
navy:           background:#0e192d; color:#fff; box-shadow:none;
orange text:    color:#ff4e08;                                  /* white cell, number and label both orange */
orange fill:    background:#ff4e08; color:#fff; box-shadow:none;
blue fill:      background:#2471b5; color:#fff; box-shadow:none;
```

Order, row by row: navy | white with orange text / white | orange fill / blue fill | white. Three coloured, three white, never two of the same colour touching.

### 3.13 "Mauritius Is Ready / The Numbers Speak" pill cluster

```css
/* card (412 x 376) */
position:relative; flex-shrink:0; width:412px; height:376px; overflow:hidden;
background:rgba(248,247,252,.61); border:1.5px solid #e9e9e9; border-radius:30px;
/* card title "The Opportunity" */
position:absolute; left:34.5px; top:54px; transform:translateY(-50%); font-weight:900; font-size:24px; color:#2c2842; white-space:nowrap;

/* .pp-word (45px high) */
display:inline-flex; align-items:center; justify-content:center; padding:6px 18px;
border:.75px solid #0e192d; border-radius:75px; font-weight:600; font-size:24px; color:#0e192d; white-space:nowrap;
/* filled */        background:#0e192d; color:#fafafd;
/* serif outline */ font-family:"Libre Baskerville",Georgia,serif; font-style:italic; color:#ff4e08;
/* serif on navy */ font-family:"Libre Baskerville",Georgia,serif; font-style:italic; background:#0e192d; color:#ffa371;
/* icon pill */     filled, height:45px, containing an 18px asterisk SVG filled #FFA371

/* absolute positions inside the card (left, top) and rotation */
"Mauritius" filled        36, 151.5
"Is"        filled        36, 198.75     rotate:-8.24deg
"Ready"     outline       102.75, 200.25
asterisk    filled        36, 252.75
"The"       serif outline 93, 244.5      rotate:-12.25deg
"Numbers"   serif outline 181.5, 247.5   rotate:8.4deg
"Speak"     serif on navy 36, 306
```

The card sits left of the stats bento with `display:flex; align-items:center; gap:45px`.

### 3.14 Launch modal ("Launching soon / Be First Through The Doors")

Opens 900 ms after load unless `localStorage["passprive_launch_popup_seen"]` is set; Escape or the close button sets the flag. Body scroll is locked while open. It can be reopened with a `passprive:open-waitlist` window event. It posts `{name, phone, email, type, submitted_at, source}` to `/api/launch-signup`. Phone validation: `/^\+?[\d\s()-]+$/` and 7 to 15 digits.

```css
/* scrim */
position:fixed; inset:0; z-index:2000; display:flex; align-items:center; justify-content:center; padding:24px;
background:rgba(8,8,8,.72); -webkit-backdrop-filter:blur(8px); backdrop-filter:blur(8px);
animation:launchOverlayIn .35s ease both;

/* panel (460 wide, 759 high at 1440 x 900) */
position:relative; width:100%; max-width:460px; max-height:calc(100vh - 48px); overflow-y:auto; padding:40px 38px 34px;
border-radius:24px; border:1px solid rgba(255,78,8,.25);
background:radial-gradient(120% 90% at 50% -10%,rgba(255,78,8,.18),transparent 60%), linear-gradient(180deg,#14223d,#0e192d);
box-shadow:0 24px 70px rgba(14,25,45,.14), 0 0 0 1px rgba(255,255,255,.02) inset; color:#fff;
animation:launchModalIn .45s cubic-bezier(.16,1,.3,1) both;

/* close (Font Awesome xmark) */
position:absolute; top:16px; right:16px; width:34px; height:34px; display:flex; align-items:center; justify-content:center;
border-radius:50%; border:none; background:rgba(255,255,255,.06); color:rgba(255,255,255,.6); font-size:1rem; cursor:pointer;
transition:all .3s cubic-bezier(.4,0,.2,1);                /* :hover background:rgba(255,255,255,.12); color:#fff */

/* badge "LAUNCHING SOON" */
display:inline-flex; align-items:center; gap:8px; padding:6px 14px; margin-bottom:20px; border-radius:999px;
border:1px solid rgba(255,78,8,.35); background:rgba(255,78,8,.1); color:#ffa582;
font-size:.72rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase;
/* pulsing dot */ width:8px; height:8px; border-radius:50%; background:#ffa582; animation:launchPulse 1.8s ease-out infinite;

/* title */ font-family:"Libre Baskerville",Georgia,serif; font-size:2rem; line-height:1.08; margin:0 0 14px; color:#fff;  /* computed weight 700 */
/* title em (line 2) */ font-style:italic; color:#ffa582;
/* intro */ font-size:.94rem; line-height:1.6; color:rgba(255,255,255,.7); margin:0 0 26px;

/* form */  display:flex; flex-direction:column; gap:16px;
/* two-way toggle */ display:grid; grid-template-columns:1fr 1fr; gap:10px;
/* toggle button (186 x 48) */
display:flex; align-items:center; justify-content:center; gap:8px; padding:12px 10px; border-radius:12px;
border:1.5px solid rgba(255,255,255,.12); background:rgba(255,255,255,.05); color:rgba(255,255,255,.75);
font-family:"DM Sans",system-ui,sans-serif; font-size:.86rem; font-weight:600; cursor:pointer; transition:all .3s cubic-bezier(.4,0,.2,1);
/* toggle :hover */    border-color:rgba(255,78,8,.4); color:#fff;
/* toggle selected */  border-color:rgba(255,78,8,.7); background:rgba(255,78,8,.14); color:#ffa582;
/* toggle icon (emoji) */ font-size:1.05rem;

/* field */ display:flex; flex-direction:column; gap:8px;
/* label */ font-size:.82rem; font-weight:600; color:rgba(255,255,255,.7);      /* "(optional)": font-weight:500; color:rgba(255,255,255,.4) */
/* input (382 x 46) */
background:rgba(255,255,255,.06); border:1.5px solid rgba(255,255,255,.12); border-radius:12px; padding:13px 16px;
color:#fff; font-size:.9rem; font-family:"DM Sans",system-ui,sans-serif; transition:all .3s cubic-bezier(.4,0,.2,1);
/* ::placeholder */ color:rgba(255,255,255,.3);
/* :focus */        outline:none; border-color:rgba(255,78,8,.5); background:rgba(255,255,255,.08);
/* error state */   border-color:rgba(220,38,38,.85); background:rgba(220,38,38,.08);
/* error text */    font-size:.76rem; font-weight:500; color:#FCA5A5;

/* submit */ .btn .btn-primary .btn-full (3.8) with margin-top:6px       /* label "Claim My Launch Deal" + a typed right arrow; while sending: "Reserving your spot..." */
/* fine print */ font-size:.76rem; line-height:1.5; color:rgba(255,255,255,.4); text-align:center; margin:4px 0 0;

/* success state */
text-align:center; padding:8px 0 4px; animation:launchModalIn .4s cubic-bezier(.16,1,.3,1) both;
/* tick disc */ width:66px; height:66px; margin:0 auto 22px; display:flex; align-items:center; justify-content:center; border-radius:50%;
                background:linear-gradient(135deg,#ff4e08 0,#ffa582 100%); color:#0e192d; font-size:1.7rem; box-shadow:0 8px 30px rgba(255,78,8,.45);
/* then the same title style ("You're On The List!"), intro, and a full-width gradient button */
```

Copy in the modal: badge "Launching Soon"; title "Be First Through / The Doors."; toggle "I'm a Customer" / "I'm a Merchant"; fields "Your Name", "Phone Number" (placeholder `+230 5xxx xxxx`), "Email (optional)"; fine print "No spam: just one message when we go live. You can opt out anytime." (the site uses an em dash after "spam").

### 3.15 Footer

```css
/* <footer> */  flex-shrink:0; background:#080808; padding:0; border-top:0; height:368px; font-family:Inter,system-ui,sans-serif;
/* container */ position:relative; width:1072px; max-width:none; height:100%; margin:0 auto; padding:0;
/* brand block */ position:absolute; left:0; top:58.8px;
/* logo */      display:inline-flex; margin-left:36px;     /* orange lockup at 0.62 scale: tile 24.18px, wordmark 16.67px */
/* tagline */   margin-top:32px; font-size:12.7px; line-height:22.4px; color:rgba(255,255,255,.45);
/* "CALL US" */ margin-top:24.4px; margin-bottom:12.6px; font-size:9.7px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:rgba(255,255,255,.4);
/* phone row */ display:inline-flex; align-items:center; gap:9.7px; text-decoration:none;
/* phone icon box */ width:32.8px; height:32.8px; border-radius:6px; background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.1);
                     display:flex; align-items:center; justify-content:center; color:rgba(255,255,255,.5); font-size:11px;
/* phone number */   font-family:"DM Sans",system-ui,sans-serif; font-size:14.9px; font-weight:600; letter-spacing:.02em;
                     font-variant-numeric:tabular-nums; color:rgba(255,255,255,.75);
/* link columns */   position:absolute; top:40.3px; left:556px / 815px / 970px; display:flex; flex-direction:column; gap:14.4px;
/* column title */   font-size:10.4px; line-height:14.6px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:rgba(255,255,255,.4); margin-bottom:4.5px;
/* column link */    font-size:12.6px; line-height:17.6px; color:rgba(255,255,255,.5); white-space:nowrap; text-decoration:none;    /* :hover color:#ff4e08 */
/* bottom bar */     position:absolute; left:0; right:0; top:298.6px; height:75px; display:flex; align-items:center; justify-content:space-between;
                     border-top:1px solid rgba(255,255,255,.06);
/* bottom text */    font-size:11.9px; color:rgba(255,255,255,.3);
```

Footer copy: tagline "Mauritius' Lifestyle Membership Platform." / "Discover • Book • Pay • Repeat."; columns Platform, Features, Company; legal line left, "Made with [heart] in Mauritius [flag]" right.

### 3.16 Components the new page will need that already exist on the site

Membership tier cards (Consumers page, "Pick Your Membership"): this is the native pattern for fold 2.

```css
/* title above */ text-align:center; margin-bottom:32px; font-weight:600; font-size:clamp(22px,2vw,28px); color:#0e192d;
/* grid */        display:grid; grid-template-columns:repeat(3,1fr); gap:24px;          /* 3 x 368 at 1440 */
/* card */
position:relative; background:#fff; border:1px solid #f0e4de; border-radius:28px; padding:32px 24px;
box-shadow:0 6px 24px rgba(14,25,45,.05);
transition:transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease, border-color .35s ease, background-color .35s ease;
/* card:hover */ transform:translateY(-6px); border-color:#ffc2a6; box-shadow:0 22px 50px rgba(255,78,8,.14);

/* featured middle card (Privé Plus) */ background:#0e192d; border-color:#0e192d; transform:scale(1.03);
   /* name, price, list text #fff; tagline, old price, "/year" #9aa7bd; ticks #ffa582; hover shadow 0 24px 56px rgba(14,25,45,.3) */
/* third card (Privé Black) */          background:linear-gradient(160deg,#eaf6ff,#fff 70%); border-color:#cfe6fb;     /* price color:#0031d3 */

/* "Best Value" tag */
position:absolute; top:-14px; left:50%; transform:translateX(-50%); padding:5px 16px; border-radius:100px; white-space:nowrap;
font-size:.7rem; font-weight:800; color:#fff; background:linear-gradient(127.96deg,#ff4e08 7.59%,#0031d3 116.61%);
box-shadow:0 6px 16px rgba(255,78,8,.3);

/* name / price row */ display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:6px;
/* tier name */  font-family:"Libre Baskerville",Georgia,serif; font-style:italic; font-weight:700; font-size:1.05rem; margin-bottom:4px;
/* price */      font-size:1.05rem; font-weight:800; color:#0e192d; text-align:right; line-height:1.2;      /* free tier: color:#5f5b70; font-size:1rem */
/* old price */  text-decoration:line-through; font-size:.82em; font-weight:500; color:#5f5b70; margin-right:3px;
/* "/year" */    font-size:.72rem; font-weight:500; color:#5f5b70;
/* tagline */    font-size:.8rem; color:#5f5b70; margin-bottom:20px;
/* <ul> */       list-style:none; display:flex; flex-direction:column; gap:10px;
/* <li> */       position:relative; padding-left:20px; font-size:.86rem; line-height:1.5;
/* <li>::before */ content:"\2713"; position:absolute; left:0; top:0; color:#e24400; font-weight:800;
/* green note */ margin-top:16px; padding:8px 12px; font-size:.78rem; font-weight:700; color:#16A34A; background:#F0FDF4; border:1px solid #bbf7d0; border-radius:8px;
/* locked note */ margin-top:16px; padding:8px 12px; font-size:.75rem; color:#5f5b70; background:#FEF2F2; border:1px solid #fecaca; border-radius:8px;
/* footnote */   text-align:center; font-size:.78rem; color:#5f5b70; margin-top:24px;
```

Live copy of that block: "Privé Free, MUR 0" / "Privé Plus, MUR 6,000 struck through, MUR 4,000 /year" (tag "Best Value") / "Privé Black, MUR 9,000 struck through, MUR 7,000 /year". Each tier name is prefixed by an emoji. Cashback rows on the same page: Privé Free 0.5%, Privé Plus 1.5%, Privé Black 3% at Preferred Partners.

Generic white card with icon disc (Merchants "Everything Else Merchants Get"):

```css
/* card */ position:relative; overflow:hidden; background:#fff; border:1px solid #f0e4de; border-radius:28px; padding:28px;
           box-shadow:0 6px 24px rgba(14,25,45,.05);          /* same transition and hover as the tier card */
/* card::before (gradient line that draws in on hover) */
content:""; position:absolute; inset:0 0 auto; height:3px; background:linear-gradient(127.96deg,#ff4e08 7.59%,#0031d3 116.61%);
transform:scaleX(0); transform-origin:left; transition:transform .45s ease;            /* :hover -> scaleX(1) */
/* icon disc */ display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; width:56px; height:56px; margin-bottom:16px;
                border-radius:50%; background:#fff7f3; box-shadow:0 4px 12px rgba(255,78,8,.12); font-size:26px; line-height:1; color:#ff4e08;
                transition:transform .35s cubic-bezier(.2,.8,.2,1);       /* card:hover -> translateY(-3px) rotate(-8deg) scale(1.06) */
/* h4 */ font-size:1rem; font-weight:700; margin-bottom:8px; color:#0e192d;
/* p */  font-size:.86rem; line-height:1.75; color:#5f5b70;
/* small gradient tag inside a card */ display:inline-block; margin-top:12px; padding:4px 12px; border-radius:100px; font-size:.65rem; font-weight:800;
                letter-spacing:.1em; text-transform:uppercase; background:linear-gradient(127.96deg,#ff4e08 7.59%,#0031d3 116.61%); color:#fff; box-shadow:0 6px 16px rgba(255,78,8,.3);
```

Navy CTA bar (bottom of Merchants and Institutions):

```css
position:relative; overflow:hidden; display:flex; align-items:center; justify-content:space-between; gap:24px;
padding:36px 44px; border:0; border-radius:32px; background:linear-gradient(135deg,#0e192d,#14305c);
/* ::before glow */ content:""; position:absolute; right:-120px; top:-160px; width:420px; height:420px; border-radius:50%;
                    background:radial-gradient(circle,rgba(255,78,8,.45),rgba(255,78,8,0) 65%); animation:pptDrift 12s ease-in-out infinite alternate;
/* headline */ display:block; margin-bottom:4px; color:#fff; font-size:1.2rem; font-weight:700;
/* sub */      color:rgba(255,255,255,.5); font-size:.9rem; margin:0;
/* + a .btn .btn-primary on the right (position:relative so it sits above the glow) */
```

Navy form panel (Contact page): the native pattern for the merchant interest form.

```css
/* panel */
position:relative; overflow:hidden; display:flex; gap:48px; align-items:flex-start; margin-top:20px; padding:40px;
border-radius:36px; background:linear-gradient(140deg,#0e192d,#14305c); box-shadow:0 30px 70px rgba(14,25,45,.25);
/* ::before glow */ content:""; position:absolute; right:-160px; top:-200px; width:520px; height:520px; border-radius:50%; pointer-events:none;
                    background:radial-gradient(circle,rgba(255,78,8,.32),rgba(255,78,8,0) 65%); animation:pptDrift 15s ease-in-out infinite alternate;
/* left column of "I'm a ..." options */ flex:0 0 240px; display:flex; flex-direction:column; gap:12px;
/* option button (240 x 62) */
display:flex; align-items:center; gap:14px; padding:16px 20px; text-align:left; cursor:pointer;
background:rgba(255,255,255,.04); border:1.5px solid rgba(255,255,255,.08); border-radius:24px; transition:all .3s cubic-bezier(.4,0,.2,1);
/* option icon (emoji) */ font-size:1.5rem;       /* option label */ font-size:.9rem; font-weight:600; color:rgba(255,255,255,.8);
/* option :hover */  background:rgba(255,78,8,.15); border-color:rgba(255,78,8,.4); transform:translateX(4px);
/* option selected */ background:rgba(255,78,8,.15); border-color:#ff4e08; box-shadow:0 0 0 3px rgba(255,78,8,.18); transform:translateX(4px);
/* option :focus-visible */ outline:2px solid #ff4e08; outline-offset:2px;
/* form */ flex:1 1;
/* two-field row */ display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:20px;
/* labels, inputs, textarea */ identical to the modal (3.14); textarea: resize:vertical; rows show 100px high
/* submit */ .btn .btn-primary .btn-full, label "Send Message" + typed right arrow
/* success strip */ display:flex; align-items:center; gap:10px; margin-top:16px; padding:16px 20px; border-radius:12px;
                    background:rgba(22,163,74,.15); border:1px solid rgba(22,163,74,.3); color:#4ADE80; font-weight:600; font-size:.9rem;
/* error strip */   background:rgba(220,38,38,.15); border-color:rgba(220,38,38,.3); color:#FCA5A5;
/* line under the panel */ margin-top:28px; text-align:center; font-size:.9rem; color:#5f5b70;   /* phone link: color:#ff4e08; font-weight:600 */
```

Navy "maths" banner with step tiles (Consumers page), useful for a 1-2-3 explainer:

```css
/* banner */ position:relative; overflow:hidden; padding:44px 48px; margin-bottom:60px; text-align:center; border:0; border-radius:32px;
             background:linear-gradient(135deg,#0E192D,#14305C);
/* ::before glow */ left:-120px; bottom:-200px; width:460px; height:460px; border-radius:50%;
                    background:radial-gradient(circle,rgba(255,78,8,.35),rgba(255,78,8,0) 65%); animation:pptDrift 14s ease-in-out infinite alternate;
/* eyebrow */ font-size:.8rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:#ff4e08; margin-bottom:10px;
/* serif line */ font-family:"Libre Baskerville",Georgia,serif; font-style:italic; font-size:1.8rem; color:#fff; margin-bottom:36px;
/* steps row */ display:flex; align-items:center; justify-content:center; gap:20px; flex-wrap:wrap; margin-bottom:32px;
/* step tile */ background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.09); border-radius:16px; padding:20px 24px; min-width:130px;
                transition:transform .3s ease, background-color .3s ease;      /* :hover translateY(-4px); background:rgba(255,255,255,.09) */
/* result tile */ background:rgba(255,78,8,.15); border-color:rgba(255,78,8,.4);
/* step value */ font-family:"Libre Baskerville",Georgia,serif; font-size:1.4rem; font-weight:800; color:#fff; margin-bottom:4px;   /* result: color:#ffa582; font-size:1.6rem */
/* step caption */ font-size:.72rem; color:rgba(255,255,255,.45); line-height:1.4;
/* operator between tiles */ font-size:1.6rem; font-weight:800; color:rgba(255,255,255,.2);
/* closing line */ font-size:.95rem; color:rgba(255,255,255,.6); max-width:540px; margin:0 auto; line-height:1.7;   /* strong: color:#fff */
```

CSS phone mock with a deal card (Consumers page), the closest thing the site has to a deal tile:

```css
/* phone */  background:#0e192d; border-radius:36px; padding:10px; box-shadow:0 30px 70px rgba(14,25,45,.28), inset 0 0 0 1px rgba(255,255,255,.06);
             animation:phoneFloat 6s ease-in-out 1s infinite;                    /* 353.5 x 440 */
/* screen */ background:#0b1424; border-radius:28px; padding:18px 14px; min-height:420px;
/* tier badge */ background:linear-gradient(127.96deg,#ff4e08 7.59%,#0031d3 116.61%); color:#fff; font-size:.6rem; font-weight:800; padding:3px 8px; border-radius:100px; letter-spacing:.1em;
/* category chip */ background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.08); color:rgba(255,255,255,.6); padding:6px 10px; border-radius:8px; font-size:.7rem; font-weight:600;
/* category chip active */ background:rgba(255,78,8,.2); border-color:rgba(255,78,8,.4); color:#ffa582;
/* deal card */ background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.07); border-radius:12px; padding:12px; margin-bottom:8px;
/* deal name */ font-size:.82rem; font-weight:700; color:#fff;
/* deal badge "20% OFF" */ font-size:.65rem; font-weight:800; color:#fff; background:linear-gradient(127.96deg,#ff4e08 7.59%,#0031d3 116.61%); padding:3px 8px; border-radius:6px;
/* deal meta */ font-size:.7rem; color:rgba(255,255,255,.4); margin-bottom:8px;
/* deal action "Book Table" + arrow */ font-size:.72rem; font-weight:700; color:#ff4e08;
```

---

## 4. The logo lockup

### 4.1 How it is built

It is not an image. It is a glyph tile plus live text:

```html
<span class="pp-logo pp-logo--orange">
  <span class="pp-logo__tile"><img src="/figma/logo-glyph-home.svg" width="25.557" height="27.775" alt=""></span>
  <span class="pp-logo__word"><span class="pp-logo__pass">Pass</span><span class="pp-logo__prive">privé</span></span>
</span>
```

| Part | Spec (at `--u` = 1px; measured size of the whole lockup: 160.03 x 39) |
|---|---|
| Lockup | `display:inline-flex; align-items:center; gap:10px` |
| Tile | 39 x 39, `border-radius:9.312px`, `background:linear-gradient(180deg,#ffa582 63.765%,#ff4800)` (flat peach for the top two thirds, then a quick fall to deep orange) |
| Glyph | A keyhole under a curled arc (a "P" that reads as a door or key). 25.557 x 27.775, placed at `left:6.71px; top:5.81px` in the tile. Three paths, each filled with a white-to-orange linear gradient (`white` to `#F37847`, `white` to `#FF4800` twice), which makes it look softly embossed |
| Wordmark box | `display:flex; align-items:baseline; font-size:26.891px; line-height:normal; white-space:nowrap` (111.03 x 35) |
| "Pass" | DM Sans, weight 500, `letter-spacing:-2.1009px` (-0.0781em), `margin-right:-.84px` so it tucks under the p |
| "privé" | Libre Baskerville, weight 700, italic, `letter-spacing:-1.2605px` (-0.0469em). Lower case p, acute on the e |
| Wordmark colour | each span: `background:linear-gradient(180deg,#ffa582,#ff4800); -webkit-background-clip:text; background-clip:text; color:transparent` |
| Casing | The mark reads "Passprivé": capital P, everything else lower case, one word, two typefaces |

Three variants exist in the CSS and JS:

| Variant | Tile | Glyph file | Wordmark | Where the site uses it |
|---|---|---|---|---|
| `orange` (default) | peach-to-orange gradient | `logo-glyph-home.svg` (white glyph) | orange gradient | Header on Home and all `.ppt` pages (light peach background), About header (white), and unchanged on the `#080808` footer at 0.62 scale |
| `white` | solid `#fff` | `about-logo-glyph.svg` (orange glyph: `#FFB79B` to `#FF6125`, `#FF6F36` to `#FF6125`, `#FF9E79` to `#FF6125`) | solid `#fff` | On the solid `#ff4e08` team banner |
| `light` | `linear-gradient(180deg,#fff 63.765%,#ffe3d8)` | `logo-glyph-mission.svg` (same orange glyph) | `linear-gradient(180deg,#fff,#ffd4c3)` | Header over the orange Vision & Mission hero |

`white` and `light` use slightly larger type: `gap:10.884px; font-size:27.759px; letter-spacing:-2.1687px / -1.3012px; margin-right:-.867px` (lockup 164.53 x 39).

So: on a light background use `orange`. On a dark background the site also uses `orange` (footer). On saturated orange use `white` or `light`. There is no navy-specific variant in the code.

### 4.2 Snippet (live text; glyph as inline SVG)

Needs the DM Sans and Libre Baskerville link from section 2.1. Set `--u` on `.pp-logo` to scale (`1px` = header size, `.62px` = footer size). If more than one copy is on a page, give each copy its own gradient ids (`pplag0..2` below).

```html
<style>
/* Passprive logo lockup: values copied from business.passprive.com (_next/static/css/18c554ac4a60277f.css, .pp-logo*).
   The site multiplies every number by --u (= viewport/1440, so 1px at a 1440 viewport). Set --u to scale the lockup. */
.pp-logo{--u:1px;display:inline-flex;align-items:center;gap:calc(10 * var(--u));line-height:normal;-webkit-font-smoothing:antialiased;font-optical-sizing:auto;font-variation-settings:"opsz" 14}
.pp-logo__tile{position:relative;flex-shrink:0;width:calc(39 * var(--u));height:calc(39 * var(--u));border-radius:calc(9.312 * var(--u));background:linear-gradient(180deg,#ffa582 63.765%,#ff4800)}
.pp-logo__glyph{position:absolute;display:block;left:calc(6.71 * var(--u));top:calc(5.81 * var(--u));width:calc(25.557 * var(--u));height:calc(27.775 * var(--u))}
.pp-logo__word{display:flex;align-items:baseline;font-size:calc(26.891 * var(--u));line-height:normal;white-space:nowrap}
.pp-logo__pass{font-family:"DM Sans",sans-serif;font-weight:500;letter-spacing:calc(-2.1009 * var(--u));margin-right:calc(-.84 * var(--u))}
.pp-logo__prive{font-family:"Libre Baskerville",Georgia,serif;font-weight:700;font-style:italic;letter-spacing:calc(-1.2605 * var(--u))}
/* orange (default): gradient wordmark. Used on light pages and, unchanged, on the #080808 footer */
.pp-logo--orange .pp-logo__pass,.pp-logo--orange .pp-logo__prive,.pp-logo--light .pp-logo__pass,.pp-logo--light .pp-logo__prive{background:linear-gradient(180deg,#ffa582,#ff4800);-webkit-background-clip:text;background-clip:text;color:transparent}
/* white + light variants share slightly larger type */
.pp-logo--white,.pp-logo--light{gap:calc(10.884 * var(--u))}
.pp-logo--white .pp-logo__word,.pp-logo--light .pp-logo__word{font-size:calc(27.759 * var(--u))}
.pp-logo--white .pp-logo__pass,.pp-logo--light .pp-logo__pass{letter-spacing:calc(-2.1687 * var(--u));margin-right:calc(-.867 * var(--u))}
.pp-logo--white .pp-logo__prive,.pp-logo--light .pp-logo__prive{letter-spacing:calc(-1.3012 * var(--u))}
/* white: white tile, orange glyph, solid white wordmark (site uses it on the solid #ff4e08 team banner) */
.pp-logo--white .pp-logo__tile{background:#fff}
.pp-logo--white .pp-logo__word{color:#fff}
/* light: near-white tile and near-white gradient wordmark (site uses it on the orange Vision & Mission hero) */
.pp-logo--light .pp-logo__tile{background:linear-gradient(180deg,#fff 63.765%,#ffe3d8)}
.pp-logo--light .pp-logo__glyph{left:calc(6.7 * var(--u))}
.pp-logo--light .pp-logo__pass,.pp-logo--light .pp-logo__prive{background-image:linear-gradient(180deg,#fff,#ffd4c3)}
</style>

<!-- light background (and, unchanged, dark background: the site footer uses this same variant with style="--u:.62px") -->
<span class="pp-logo pp-logo--orange" aria-label="Passprivé"><span class="pp-logo__tile"><svg class="pp-logo__glyph" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25.5566 27.7754" fill="none" aria-hidden="true"><g><path d="M2.87567 11.6427C-5.12283 3.63476 5.01578 -2.37109 15.5368 1.90685C7.64748 4.58428 5.59572 8.27209 4.84244 11.0081C4.59552 11.9049 3.53304 12.3008 2.87567 11.6427Z" fill="url(#pplag0)"/><path d="M10.5918 12.5947C12.7817 12.5947 14.5576 14.3707 14.5576 16.5605C14.5576 17.6079 14.1506 18.5596 13.4869 19.268C13.1245 19.6548 12.8632 20.1498 12.9014 20.6785L13.2975 26.1719C13.3599 27.0382 12.6739 27.7754 11.8054 27.7754H9.46466C8.59412 27.7754 7.90744 27.0349 7.97295 26.1669L8.37932 20.782C8.42059 20.2351 8.14186 19.7249 7.75821 19.333C7.0585 18.6182 6.62702 17.6399 6.62695 16.5605C6.62695 14.3708 8.40205 12.5949 10.5918 12.5947Z" fill="url(#pplag1)"/><path d="M18.1496 18.2932C18.4191 4.87988 7.83542 1.35675 3.62695 1.35675C23.4161 -5.1421 32.2641 13.4956 19.7932 19.4692C18.9954 19.8514 18.1318 19.1777 18.1496 18.2932Z" fill="url(#pplag2)"/></g><defs><linearGradient id="pplag0" x1="2.82063" y1="13.0256" x2="12.7162" y2="0.486331" gradientUnits="userSpaceOnUse"><stop stop-color="white"/><stop offset="1" stop-color="#F37847"/></linearGradient><linearGradient id="pplag1" x1="10.6962" y1="10.1244" x2="10.6962" y2="86.6644" gradientUnits="userSpaceOnUse"><stop stop-color="white"/><stop offset="1" stop-color="#FF4800"/></linearGradient><linearGradient id="pplag2" x1="8.58943" y1="0.817696" x2="33.7336" y2="39.8627" gradientUnits="userSpaceOnUse"><stop stop-color="white"/><stop offset="1" stop-color="#FF4800"/></linearGradient></defs></svg></span><span class="pp-logo__word"><span class="pp-logo__pass">Pass</span><span class="pp-logo__prive">privé</span></span></span>
```

For the `white` variant change the class to `pp-logo--white` and swap the inline glyph for the orange one:

```html
<svg class="pp-logo__glyph" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25.5566 27.7754" fill="none" aria-hidden="true"><g><path d="M2.87567 11.6427C-5.12283 3.63476 5.01578 -2.37109 15.5368 1.90685C7.64748 4.58428 5.59572 8.27209 4.84244 11.0081C4.59552 11.9049 3.53304 12.3008 2.87567 11.6427Z" fill="url(#ppldg0)"/><path d="M10.5918 12.5947C12.7817 12.5947 14.5576 14.3707 14.5576 16.5605C14.5576 17.6079 14.1506 18.5596 13.4869 19.268C13.1245 19.6548 12.8632 20.1498 12.9014 20.6785L13.2975 26.1719C13.3599 27.0382 12.6739 27.7754 11.8054 27.7754H9.46466C8.59412 27.7754 7.90744 27.0349 7.97295 26.1669L8.37932 20.782C8.42059 20.2351 8.14186 19.7249 7.75821 19.333C7.0585 18.6182 6.62702 17.6399 6.62695 16.5605C6.62695 14.3708 8.40205 12.5949 10.5918 12.5947Z" fill="url(#ppldg1)"/><path d="M18.1496 18.2932C18.4191 4.87988 7.83542 1.35675 3.62695 1.35675C23.4161 -5.1421 32.2641 13.4956 19.7932 19.4692C18.9954 19.8514 18.1318 19.1777 18.1496 18.2932Z" fill="url(#ppldg2)"/></g><defs><linearGradient id="ppldg0" x1="2.82063" y1="13.0256" x2="12.7162" y2="0.486331" gradientUnits="userSpaceOnUse"><stop stop-color="#FFB79B"/><stop offset="1" stop-color="#FF6125"/></linearGradient><linearGradient id="ppldg1" x1="10.6962" y1="10.1244" x2="10.6962" y2="86.6644" gradientUnits="userSpaceOnUse"><stop stop-color="#FF6F36"/><stop offset="1" stop-color="#FF6125"/></linearGradient><linearGradient id="ppldg2" x1="8.58943" y1="0.817696" x2="33.7336" y2="39.8627" gradientUnits="userSpaceOnUse"><stop stop-color="#FF9E79"/><stop offset="1" stop-color="#FF6125"/></linearGradient></defs></svg>
```

### 4.3 Saved files

- `assets/brand/logo-lockup.html`: demo page with every variant on its real background. Section A is the live-text lockup above (light, dark footer, navy, on-orange white, on-orange light). Section B is a fully outlined, single inline `<svg>` per variant that needs no fonts and no CSS. Each block is fenced by `<!-- ===== COPY ... -->` comments.
- `assets/brand/logo-lockup-orange.svg`, `logo-lockup-white.svg`, `logo-lockup-light.svg`: the outlined lockups as standalone files (about 10 KB each).

The outlined version was generated from the site's own font files (DM Sans instanced at wght 500 / opsz 14, Libre Baskerville Italic at wght 700), shaped with kerning on and ligatures off, using the letter-spacing and margin above. Its advance width comes out at 160.08 against 160.03 measured on the site, and a 4x overlay against the live header matched by eye. The SVG viewBox is 162.927 wide rather than 160.084 so the italic acute accent, which overhangs its advance box, is not clipped. The full orange SVG is reproduced in the appendix.

---

## 5. Imagery, illustration and decorative devices

### 5.1 Photography

- Subject matter: people in real hospitality and city settings. A barista with a tablet in a cafe (merchants), three friends at a restaurant table with a phone (consumers), silhouettes in a glass boardroom (corporates), a classical stone bank facade against blue sky (institutions). Warm, natural colour; no duotone, no colour wash, no gradient overlay on any photo.
- Source files are 1000px wide PNGs (`aud-*.png`, 667 to 778 high) shown as wide letterbox crops (359 x 135, roughly 8:3) by absolute-positioning the image larger than its tile.
- Framing device: diagonal rounded corners (29.929px on two opposite corners, 0 on the other two), a translucent black tab (`rgba(0,0,0,.49)`) with tracked capitals in one corner, and a 4% zoom over .4s on hover.
- Cut-out hero figure (Vision & Mission): a full-height studio cut-out of a smiling man in an orange tie-dye shirt and orange trousers, holding a phone that shows the app, with a transparent background (`mission-hero.png`, 1024 x 1536). It is placed bleeding off the right edge (container at x = 623.25, 1172 wide, image at 82.29% width) on the hero gradient `rgba(255,78,8,.8)` to white. Wardrobe is colour-matched to the brand orange.
- Team portraits: cut-out head-and-shoulders on gradient cards (blue `#06549e` to `#6bb7eb`, or peach `#ffa872` to `#fff7f2`), 268 x 368 with 32px radius, with a blurred colour fade over the bottom edge.
- There is no food photography and no merchant photography anywhere on the corporate site. The big deal photograph will be a first.

### 5.2 Phone mockup

- `app-mockup.png`, 926 x 1699, transparent. A dark-framed iPhone render in three-quarter perspective baked into the PNG; there is no CSS transform or tilt. Measured on the alpha channel: the top edge rises about 9.9 degrees to the right, the right edge is vertical and the left edge leans about 1.6 degrees. It reads as a phone turned slightly towards the viewer's left.
- Placement on Home: a 387 x 462 window with `overflow:hidden` at x = 863.5, y = 203.63. The image is 387.342 x 710.684, offset `left:-.06px; top:9.75px`, so only the top 65% shows and the phone is cropped by the window's bottom edge. The dashed stat chips start 10px below, which hides the cut.
- Under it: `hero-shadow.svg`, a blurred (std dev 12) sliver of `#4FA4D9` at 27% opacity, 794.56 x 93.75 at x = 848.28, y = 677.63. It reads as a cool blue floor shadow.
- The screen shows the real app: deep blue header with the member name and a "PrivéPlus" pill, an orange-to-violet "Total cash back" card with a glossy 3D orange coin carrying the keyhole glyph, a green "Total savings" card with a piggy bank, a blue "Stamp rewards" card with a rosette, then "Active bookings".
- On `.ppt` pages the phone is drawn in CSS instead (section 3.16) and floats (`phoneFloat`).

### 5.3 Icons and small illustrations

| Kind | Examples | Treatment |
|---|---|---|
| Material Symbols, filled, `#FF4E08` | pills (18px), feature discs (24px), arrow-in-circle on the CTA (24px, white), asterisk (18px, `#FFA371`) | Monochrome orange line or solid icons. SVG ids say `..._24dp_1F1F1F_FILL1_wght300_GRAD0_opsz24` (and `FILL0_wght400` for the 24px set). Which Material Symbols family (Outlined or Rounded) is not stated in the files |
| Flat illustrated icons | `icon-customer.png`, `icon-order.png`, `icon-building.png`, `icon-bank.png` (512px sources shown at 36 to 42px) | Flat multi-colour, slightly cartoon, no outline; they sit top-left on the audience cards |
| Glossy 3D objects | `star-badge.png` (orange sphere-like disc with a cream star, shown 26 x 24), the coin and rosette inside the app screen | The only 3D-looking objects. Orange and gold with soft highlights |
| Flat-shaded object | `paper-plane.png` (two-tone blue paper plane, shown at 28px in the Mission chip) | |
| Flag | `flag-mu.png`, a waving Mauritius flag (red, blue, yellow, green), shown 27 x 18 inside the "#1 Savings App" chip | The only place the four national colours appear |
| Emoji | card icons, option buttons and tier names on `.ppt` pages | Rendered in 56px warm discs (`#fff7f3`) with an orange-tinted shadow |
| Font Awesome solid | ticks in lists, phone icon, modal close | `#e24400` on light, 50% white in the footer |

### 5.4 Glows

All glows are soft blurred circles behind content, `pointer-events:none`, and are hidden below 1100px on canvas pages.

| Glow | Construction | Position |
|---|---|---|
| Hero sky glow | `hero-glow.svg`: circle r = 228.75 filled `#D7F0FF`, Gaussian blur std dev 375, in a 1957.5 box | Home hero at x = 382.5, y = -213.37 (centre near x = 1361, y = 765: lower right, behind the phone and stats). Gives the cool blue haze against the peach wash |
| `.ppt` sky glow | 640px circle, `radial-gradient(circle at 35% 35%,rgba(215,240,255,.95),rgba(215,240,255,0) 65%)` | `top:-140px; right:-180px`, drifting (`pptDrift 16s`) |
| Orange glow | `mission-glow-orange.svg`: circle r = 123.75 `#FF6F08`, blur 186, 991.5 box | behind the Vision panel and lower left of the Mission hero |
| Blue glow | `mission-glow-blue.svg`: circle r = 237.75 `#62B8FF` at 36%, blur 75, 775.5 box | behind the Mission panel |
| Banner glow | `about-hero-ellipse.svg`: ellipse 346 x 346.5, gradient `#FFCE9D` to `#FF4800`, blur 95.25 | inside the orange team banner at `left:63.5px; top:-423.5px` (a lighter hot spot at the top centre) |
| Orange corner glow on navy panels | CSS radial gradients (section 1.3) | top right, or bottom left on the maths banner; drifting |
| Halo behind mock widgets | `inset:10% -6% -6% 10%`, `border-radius:40px`, peach or blue radial, `filter:blur(10px)` | offset down and right behind the widget |

### 5.5 Swirl lines

`swirl.svg` (574.8 x 388.4): one looping hairline, `stroke-width:1.5`, stroke gradient `#FF4E08` to `#0031D3`, Gaussian blur std dev 16.5. The blur turns the line into a faint orange-to-blue smoke ribbon.

- Home body: three copies, each in a 538.64 x 600.638 box holding a 507.75 x 321 element with `transform:rotate(58.58deg) scaleY(-1)`. Boxes at (x, y) relative to the body canvas: (1092, 844), (-159.75, -20.01), (-314.25, 1279.75). All three hang half off the page edges, alternating right, left, left.
- `.ppt` pages: one copy as a background image, `no-repeat -140px 380px / 560px auto` (360px wide at 900 and below).

### 5.6 Other devices

- Dashed orange outline for small stat chips, with a three-dash connector between them.
- Hairline outline frames (Mission page): `border:.75px solid #ff4e08` (or `#0031d3`), `border-radius:60px` (left-only variant `60px 0 0 60px`), large empty rounded rectangles that overlap the content panels like a circuit trace. One is an SVG path (`mission-frame.svg`, stroke `.75` `#0031D3`).
- Tag blocks: "VISION" (orange `#ff4e08`) and "MISSION" (blue `#0031d3`): a 150 x 44 label with 4px radius in white 700 24px, a 44 x 44 square of the same colour offset diagonally, and a 10 x 29 bar rotated 45 degrees joining them.
- Tilted word pills (section 3.13).
- Two-tone paragraphs on cards (strong lead clause, weaker remainder).
- The orange circular hub with the glyph at the centre of a 2 x 2 arrangement.
- Blue is used sparingly as the cool counterweight: header CTA, gradient ends, one stat cell, one card, sky glows.

---

## 6. Motion and hover

There is no parallax, no scroll listener and no `requestAnimationFrame` anywhere in the JS bundle (checked `layout`, `page` and shared chunks). The only scripted motion is a one-shot reveal on `.ppt` pages. Home, About and Mission are static apart from hovers. A parallax fold on the new page will be new behaviour, so keep it within the vocabulary below.

### 6.1 Transitions and hovers

| Element | Transition | Hover / state |
|---|---|---|
| Default token | `--transition: all .3s cubic-bezier(.4,0,.2,1)` | used by `.btn`, inputs, options, footer links |
| Nav link | `color .2s ease, background-color .2s ease` | text `#ff4e08` |
| Header CTA | `background-color .2s ease` | `#0028ad` |
| Role pill | `border-color .2s ease, color .2s ease` | border and text `#ff4e08` |
| `.pp-btn` | `transform .2s ease, box-shadow .2s ease` | `translateY(-2px)`, `0 6px 18px rgba(255,78,8,.18)` |
| `.btn-primary` | `all .3s cubic-bezier(.4,0,.2,1)` | `translateY(-2px)`, shadow turns blue `0 16px 38px rgba(0,49,211,.26)`, and a white shine sweeps left to right once: `::after` from `translateX(-120%)` to `translateX(120%)` over `.75s ease` |
| `.btn-secondary` | same | fill `#fff1ec` |
| Photo tile image | `transform .4s ease` | `scale(1.04)` |
| White cards on `.ppt` pages | `transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease, border-color .35s ease, background-color .35s ease` | `translateY(-6px)`, border `#ffc2a6`, shadow `0 22px 50px rgba(255,78,8,.14)`; a 3px gradient line draws across the top (`scaleX(0)` to `scaleX(1)`, `.45s ease`, origin left); the icon disc does `translateY(-3px) rotate(-8deg) scale(1.06)` |
| Solid stat cards | `transform .35s ease, box-shadow .35s ease` | `translateY(-4px)`, `0 18px 40px rgba(14,25,45,.22)` |
| Step tiles on navy | `transform .3s ease, background-color .3s ease` | `translateY(-4px)`, fill `rgba(255,255,255,.09)` |
| Option buttons | `all .3s cubic-bezier(.4,0,.2,1)` | `translateX(4px)`, orange tint and border |
| Benefit rows | same | `translateX(4px)` |
| Table slot (mock widget) | same | `scale(1.05)` |
| Burger bars (mobile) | `transform .25s ease, opacity .25s ease` | bars 1 and 3 `translateY(7px) rotate(45deg)` / `translateY(-7px) rotate(-45deg)`, bar 2 fades |

No hover is defined for: the hero waitlist button, the audience cards, the dashed stat chips, the stats bento, chips and category pills.

### 6.2 Scroll reveal (`.ppt` pages only)

```css
.ppt .pp-reveal{ opacity:0; translate:0 28px;
  transition: opacity .7s ease, translate .7s cubic-bezier(.2,.8,.2,1),
              transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease, border-color .35s ease, background-color .35s ease; }
.ppt .pp-reveal.is-in{ opacity:1; translate:0 0; }
```

JS: an `IntersectionObserver` with `threshold:.12` and `rootMargin:"0px 0px -8% 0px"` adds `is-in` once and unobserves. Stagger: `transition-delay = (index among siblings % 4) * 90ms`, removed after 1400 ms so hovers are not delayed. Skipped entirely when `prefers-reduced-motion: reduce`. It uses the `translate` property so it does not fight hover `transform`. Targets: section label, title, intro, feature rows, every card type, tier cards, CTA bars, the phone mock, the form panel and its options. Side effect seen in the captures: anything not yet scrolled into view is invisible, so full-page screenshots of `.ppt` pages show blank bands.

### 6.3 Keyframes in use

```css
@keyframes pptDrift { to { transform: translate(-90px,70px) scale(1.12) } }
/* sky glow 16s; orange glows 12s (CTA bars), 14s (maths banner), 15s (contact); all ease-in-out infinite alternate */

@keyframes pptFloat { 0%,to { transform: translateY(0) } 50% { transform: translateY(-10px) } }
/* mock widgets: 7s ease-in-out infinite; second and third offset with animation-delay -2.3s and -4.6s */

@keyframes phoneFloat { 0%,to { transform: translateY(0) } 50% { transform: translateY(-12px) } }
/* CSS phone mock: 6s ease-in-out 1s infinite */

@keyframes launchOverlayIn { 0% { opacity:0 } to { opacity:1 } }                        /* .35s ease both */
@keyframes launchModalIn { 0% { opacity:0; transform: translateY(24px) scale(.97) } to { opacity:1; transform: translateY(0) scale(1) } }
/* .45s cubic-bezier(.16,1,.3,1) both; the success state replays it at .4s */
@keyframes launchPulse { 0% { box-shadow: 0 0 0 0 rgba(240,208,128,.55) } 70% { box-shadow: 0 0 0 8px rgba(240,208,128,0) } to { box-shadow: 0 0 0 0 rgba(240,208,128,0) } }
/* badge dot: 1.8s ease-out infinite. The ring colour is a leftover gold, not the brand orange */

@media (prefers-reduced-motion:reduce){ .ppt *, .ppt:after { animation:none !important } }
```

Defined but only used by dead or legacy markup: `fadeInUp` (30px), `fadeInRight` / `fadeInLeft` (40px), `waitlistGlow`, `floatShape`, `bubbleFloat`, `ecoPulse`, `missionGlow`, `missionOrbit`, `missionCardReveal`, `missionIconPulse`.

Summary of the motion language: small lifts (2px for buttons, 4 to 6px for cards), one easing family (`cubic-bezier(.2,.8,.2,1)` for movement, `ease` for colour), 0.2 to 0.45s interactions, 0.7s reveals with a 28px rise, and slow ambient loops of 6 to 16 seconds. Nothing bounces, spins or scales by more than 12%.

---

## 7. Mobile behaviour

Checked against `site2/home-mobile-full.png`, `site2/consumers-mobile-full.png`, the media queries, and computed values at 390 and 820 wide.

### 7.1 Canvas pages (Home, About, Mission): below 1100px

| Area | Behaviour |
|---|---|
| Layout | `--u:1px`. Every absolutely positioned box becomes `position:relative; left:auto; top:auto; width:auto; height:auto`. Column is `width:100%; max-width:760px; padding:0 24px` (16px below 640). So an 820 tablet gets a centred 760 column |
| Decoration | Hero glow, hero shadow, swirls, outline frames and glows: `display:none` |
| Header | 72px high. Logo at left 20px, full size (39px tile). Blue CTA hidden. Burger: 44 x 44 circle at right 16px, `border:1px solid #e9e9e9; border-radius:100px; background:rgba(255,255,255,.7)`, three 2px ink bars with 5px gaps |
| Menu | A card under the header: `left:12px; right:12px; top:72px; background:#fff; border:1px solid #e9e9e9; border-radius:20px; box-shadow:0 16px 40px rgba(14,25,45,.12)`, links stacked with `padding:12px 16px`, 4px gaps, 10px inner padding. The blue CTA returns as the last item, full width, centred, weight 600 |
| Hero | `display:flex; flex-direction:column; gap:28px; padding-top:104px; padding-bottom:56px`. Order: chips, text, role pills, CTA capsule, phone, stats |
| Chips and pills | Wrap; 15px text (38px high); gaps 12 (row) and 8 (pills). At 390 the flag chip takes its own row and the six pills wrap 3 / 2 / 1 |
| Hero type | Line 1: 40px, line-height 1.3, wraps (30px below 640). Line 2: 52px, line-height 1.2 (38px below 640). Paragraph stays 16px, full width |
| Role pills | Wrap; 16px text, `padding:10px 18px`, gap 10 |
| CTA capsule | `flex-wrap:wrap; height:auto; padding:6px; border-radius:32px; gap:4px 12px`. Button 52px high, `padding:0 32px`, 17px. Note becomes static with `padding:8px 10px`, 18px text. At 390 the note drops under the button (capsule 108px high); at 820 it stays on one line |
| Phone | `width:min(387px,100%); aspect-ratio:387/462`, centred |
| Stat chips | Wrap, centred, `margin-top:-14px` to tuck under the phone. Below 640: connectors hidden, two chips per row (`width:calc(50% - 4px)`, 8px gap), last one full width |
| Body | `padding-top:56px; padding-bottom:80px`; 72px between sections. h2 32px (27px below 640) |
| Audience cards | 2 x 2 grid, 16px gap, 308 high. Below 640: one column, 260 high, text anchored `bottom:28px` |
| Missing-link block | Stacks; feature list gap 20 |
| Photo quad | 2 x 2 CSS grid, 12px gap, tiles keep the 8:3 ratio; hub shrinks to 96px (inner 78px). Labels 12px, letter-spacing 1.6px, `padding:6px 12px`. Below 640: one column, hub hidden |
| Opportunity | Stacks. Card `max-width:412px`, centred; below 640 it is 352 high and the words scale `.9` from the left. Stats grid: rows `minmax(120px,auto)`, cell `padding:20px 24px`; below 640 one column and 38px numbers |
| Footer | `height:auto; padding:56px 0 28px`. Brand block, then a 3-column link grid (2 columns below 640, 28px gap), then the bottom bar stacked. Logo at `--u:.8px`. Text grows: links 14px, tagline 14px / 24px, phone 17px, icon box 40px |

### 7.2 `.ppt` pages

| Breakpoint | Behaviour |
|---|---|
| 1100 and below | 4-up grids become 2-up |
| 900 and below | Section padding `112px 0 80px`. Top wash 560px tall, swirl 360px wide. Feature rows stack (`gap:36px`), widget `max-width:420px`. Tier grid one column and the featured card loses its `scale(1.03)`. Phone and benefits stack with the phone centred. Maths banner steps stack and the operators rotate 90 degrees; banner padding `32px 24px`. Contact panel stacks (options become a wrapping row), `padding:24px 18px; border-radius:28px` |
| 640 and below | CTA bars stack and centre, `padding:28px`. Two-field form rows become one column. Feature text centres (list items stay left). Platform cards stack |
| 480 and below | Container padding 18px |
| Type | Page title `clamp(30px,3.3vw,48px)` = 30px on phones (line-height 35.4). Intro stays 18px / 28.8. Buttons keep 15.2px and their 56px height and do not go full width |

### 7.3 Modal

Unchanged down to 480, then `padding:34px 24px 28px` and title `1.7rem`. The scrim keeps 24px padding, so the panel is the viewport width minus 48, and it scrolls internally (`max-height:calc(100vh - 48px); overflow-y:auto`).

### 7.4 What does not change on mobile

Radii, colours, chip style, the gradient, card padding (28 to 32) and the 56 / 52px button heights. The site never switches to full-bleed cards or edge-to-edge imagery on phones; everything keeps a 16 to 18px gutter.

---

## 8. Twelve do / don't rules for a native-feeling new page

1. **Two typefaces, two voices.** Do set everything in DM Sans and reserve Libre Baskerville italic for one accent phrase per heading (line 2 of the hero at 64px / 700, an h2 phrase at 36px / 600, tier names, a single serif line on a navy panel). Don't use Poppins, Playfair, DM Serif Display or Inter (dead layers, or footer only), and don't set body copy or numbers in the serif.
2. **Headlines are two lines: sans statement, serif-italic payoff.** Do make line 1 ink `#2c2842` 800 at 48px and line 2 the gradient `linear-gradient(-61.917deg,#0031d3 17.764%,#ff4e08 42.692%)`; in section headings use navy `#0e192d` 600 at 36px with a flat `#ff4e08` serif phrase. Don't gradient-fill sans text, don't centre the page hero, don't use all caps for headings.
3. **One gradient, three jobs.** Do use `linear-gradient(127.96deg,#ff4e08 7.59%,#0031d3 116.61%)` only for the primary CTA, small badges ("Best Value", "20% OFF") and the hero serif line. Don't invent other angles or stops, and don't flood cards or sections with it. Large coloured surfaces on the site are flat navy, flat orange, the peach-to-orange tile gradient, or the blue card gradient.
4. **Label every section with a chip, not an eyebrow.** Do put a white chip (9px radius, hairline `#e0baaa`, 18px regular ink, 8 x 16 padding) 32px above each heading, and use 100px-radius orange-text pills for categories. Don't use tracked uppercase eyebrows on light backgrounds; tracked capitals exist only on photo label tabs, on navy panels and in the modal badge.
5. **Buttons are 56px pills.** Do use the gradient pill with a white 18px / 700 label and an optional 24px arrow-in-circle, a white pill with an orange hairline and orange text as the secondary, and solid `#0031d3` only for the header action. Do pair the main CTA with an italic side note inside one white capsule ("Special benefits" in DM Sans italic + "early members" in serif italic gradient): that pairing is the site's signature and suits "Redeem deal". Don't use rectangular or 8 to 12px-radius buttons outside mock widgets, and don't exceed `0 10px 28px rgba(255,78,8,.28)` for button shadow.
6. **Numbers are heavy sans, in orange or on solid colour.** Do set figures in DM Sans 700 to 900 (32px in dashed chips, 44px in bento cells), orange on white or white on navy / orange / `#2471b5`, with a 12 to 16px regular label underneath. Do use the dashed orange outline chip (14.7px radius) for small proof points and prices such as "MUR 100". Don't mix more than the three fill colours in one grid or put two same-coloured cells side by side.
7. **Cards are either a flat colour or white with a hairline, never both.** Do use 24 to 32px radii; saturated cards have no border and no shadow; white cards get `1px solid #f0e4de` and `0 6px 24px rgba(14,25,45,.05)`. For the three memberships reuse the live pattern: white / navy featured (scaled 1.03 with a gradient tag at `top:-14px`) / pale blue `linear-gradient(160deg,#eaf6ff,#fff 70%)`. Don't add glassmorphism, coloured borders thicker than a hairline, or drop shadows darker than 14% navy.
8. **Photography is real, warm and uncoloured, in asymmetric frames.** Do show the deal photograph large and natural, in a frame with diagonal rounded corners (about 30px on two opposite corners) or a 32px card, with a translucent black label tab (`rgba(0,0,0,.49)`, tracked capitals, about 21px inner radius) and a 4% hover zoom. Do take the merchant's blue strip from the site's blues (`#0031d3`, `#2471b5`, or `#06549e` to `#6bb7eb`). Don't lay gradients or brand tints over photos, and don't use illustrations where the site would use a photograph.
9. **Atmosphere comes from blurred light, not from pattern.** Do build backgrounds from the peach wash (`#ffefe9` to white), a sky-blue glow (`#d7f0ff`) on the right, orange radial glows on navy, and the blurred orange-to-blue swirl hanging half off the page edge; keep them behind content with `pointer-events:none` and drop them below 1100px. Don't add textures, confetti, geometric patterns or hard-edged shapes. For Christmas, express it with the site's own vocabulary: glossy 3D objects in orange, peach and cream like the star badge and the app coin, and warm glows. There is no red-and-green flat clip-art precedent anywhere; the only greens are status green `#16a34a` and the `#284237` label.
10. **Keep the 1200 column and the 100 / 48 / 32 rhythm.** Do lay out on a 1440 canvas with 120px margins, a 656 / 470 hero split with a 72px gutter, 100px between sections, 48px heading to content, 32px chip to heading, and scale it with `--u` if you want the same behaviour on wide screens. Do left-align section headings and centre only sub-section titles above card grids. Don't let text run edge to edge and don't use a sticky or opaque header: the site's header is absolute, transparent, and its nav is a frosted white pill.
11. **Dark is for contained panels.** Do put forms, the OTP step, 1-2-3 explainers and closing calls to action on navy panels with 32 to 36px radii (`linear-gradient(135deg,#0e192d,#14305c)` plus an orange corner glow), with inputs at `rgba(255,255,255,.06)`, `1.5px rgba(255,255,255,.12)` borders, 12px radii and an orange focus border; make any modal the navy launch-modal recipe (24px radius, `rgba(255,78,8,.25)` hairline, serif title with a peach italic second line, `rgba(8,8,8,.72)` scrim with 8px blur). Don't make full-bleed dark sections (only the `#080808` footer is full width), and don't use light modals or material-style floating labels.
12. **Move little, and slowly.** Do use 2px lifts on buttons, 6px on cards, a one-time 28px / 0.7s rise with a 90 ms stagger when things enter, the white shine sweep on the primary button, and ambient loops of 6 to 16 seconds; honour `prefers-reduced-motion`. For the screenshot parallax, translate layers by small amounts with `cubic-bezier(.2,.8,.2,1)` and no rotation or zoom beyond 1.12, since the corporate site itself has no parallax at all. Don't use bounce or elastic easings, scroll-jacking, or anything that hides content until an animation finishes without a reduced-motion and no-JS fallback (the site's own reveal leaves content invisible until scrolled into view).

Naming note that belongs with rule 1: use the logo lockup as built (section 4) and never retype it in another face. In running text the canvas pages write "Passprivé" and the `.ppt` pages and modal write "PASSPRIVÉ"; tier names are "Privé Free", "Privé Plus", "Privé Black" in serif italic.

---

## 9. Not found, uncertain, or in conflict with the brief

| Item | Status |
|---|---|
| Membership prices | The live Consumers page shows Privé Plus "MUR 6,000" struck through then "MUR 4,000 /year", and Privé Black "MUR 9,000" struck through then "MUR 7,000 /year". The brief says "was 8,000" and "was 14,000". The sale prices agree; the struck-through prices do not. The tier is called "Privé Free" on the site, not "Starter" |
| Brand spelling | Logo and canvas pages: "Passprivé". `.ppt` pages, modal, page title: "PASSPRIVÉ". The brief writes "PassPrivé". No instance of that mixed-case form exists on the site |
| Deal tile, OTP input, promo-code reveal, blurred partner logos, countdown or "drop" components | None exist on the corporate site. Closest relatives: the deal card inside the CSS phone mock, the navy modal form, the tier cards, the photo quad tiles |
| Parallax | Not present anywhere (no scroll handlers in the JS) |
| Sticky header | Not present (header is `position:absolute`) |
| Seasonal or Christmas styling | None on the site |
| Hover for the hero CTA, audience cards, stat chips | No rule defined |
| Material Symbols family | SVG ids give fill, weight, grade and optical size but not Outlined vs Rounded |
| Photographer or licence of the audience photos | Not stated anywhere on the site |
| Figma source | Asset paths are `/figma/...` and ids are Figma node ids, but the file itself is not reachable. All numbers come from the exported CSS |
| Fractional borders | `.375px`, `.5px`, `.75px` in the CSS compute to `1px` in Chromium at DPR 1. On high-density screens they render thinner. Not verified on Safari |
| `launchPulse` ring colour | `rgba(240,208,128,...)`, a leftover gold. Use `rgba(255,165,130,...)` if you want it on-palette |
| Libre Baskerville weight 800 | Requested by `.smb-val` and `.cb-num`; the family stops at 700, so it renders 700 |
| Scale behaviour between 1100 and 1920 | Taken from the CSS formula; verified by measurement only at 1440, 820 and 390 |

---

## Appendix: outlined logo lockup (orange variant, no fonts required)

Light or dark background. Scale by changing `width` and `height` together (ratio 162.927 : 39). Give the gradient ids (`ppot`, `ppop`, `ppoq`, `ppog0`, `ppog1`, `ppog2`) unique names if several copies share a page. Identical to `assets/brand/logo-lockup-orange.svg`.

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 162.927 39" width="162.927" height="39" role="img" aria-label="Passprivé" fill="none"><defs><linearGradient id="ppot" x1="0" y1="0" x2="0" y2="39" gradientUnits="userSpaceOnUse"><stop offset=".63765" stop-color="#ffa582"/><stop offset="1" stop-color="#ff4800"/></linearGradient><linearGradient id="ppop" x1="0" y1="1.994" x2="0" y2="37.006" gradientUnits="userSpaceOnUse"><stop stop-color="#ffa582"/><stop offset="1" stop-color="#ff4800"/></linearGradient><linearGradient id="ppoq" x1="0" y1="2.586" x2="0" y2="35.93" gradientUnits="userSpaceOnUse"><stop stop-color="#ffa582"/><stop offset="1" stop-color="#ff4800"/></linearGradient></defs><rect width="39" height="39" rx="9.312" fill="url(#ppot)"/><g transform="translate(6.71 5.81)"><g><path d="M2.87567 11.6427C-5.12283 3.63476 5.01578 -2.37109 15.5368 1.90685C7.64748 4.58428 5.59572 8.27209 4.84244 11.0081C4.59552 11.9049 3.53304 12.3008 2.87567 11.6427Z" fill="url(#ppog0)"/><path d="M10.5918 12.5947C12.7817 12.5947 14.5576 14.3707 14.5576 16.5605C14.5576 17.6079 14.1506 18.5596 13.4869 19.268C13.1245 19.6548 12.8632 20.1498 12.9014 20.6785L13.2975 26.1719C13.3599 27.0382 12.6739 27.7754 11.8054 27.7754H9.46466C8.59412 27.7754 7.90744 27.0349 7.97295 26.1669L8.37932 20.782C8.42059 20.2351 8.14186 19.7249 7.75821 19.333C7.0585 18.6182 6.62702 17.6399 6.62695 16.5605C6.62695 14.3708 8.40205 12.5949 10.5918 12.5947Z" fill="url(#ppog1)"/><path d="M18.1496 18.2932C18.4191 4.87988 7.83542 1.35675 3.62695 1.35675C23.4161 -5.1421 32.2641 13.4956 19.7932 19.4692C18.9954 19.8514 18.1318 19.1777 18.1496 18.2932Z" fill="url(#ppog2)"/></g><defs><linearGradient id="ppog0" x1="2.82063" y1="13.0256" x2="12.7162" y2="0.486331" gradientUnits="userSpaceOnUse"><stop stop-color="white"/><stop offset="1" stop-color="#F37847"/></linearGradient><linearGradient id="ppog1" x1="10.6962" y1="10.1244" x2="10.6962" y2="86.6644" gradientUnits="userSpaceOnUse"><stop stop-color="white"/><stop offset="1" stop-color="#FF4800"/></linearGradient><linearGradient id="ppog2" x1="8.58943" y1="0.817696" x2="33.7336" y2="39.8627" gradientUnits="userSpaceOnUse"><stop stop-color="white"/><stop offset="1" stop-color="#FF4800"/></linearGradient></defs></g><path fill="url(#ppop)" d="M50.96 28.67V9.85H57.39Q59.64 9.85 61.09 10.59Q62.54 11.34 63.24 12.61Q63.95 13.88 63.95 15.49Q63.95 17.04 63.26 18.31Q62.57 19.59 61.12 20.35Q59.67 21.12 57.39 21.12H53.65V28.67ZM53.65 18.89H57.29Q59.39 18.89 60.3 17.96Q61.2 17.04 61.2 15.49Q61.2 13.87 60.3 12.97Q59.39 12.06 57.29 12.06H53.65ZM68.41 28.99Q66.74 28.99 65.65 28.43Q64.55 27.86 64.01 26.91Q63.47 25.96 63.47 24.84Q63.47 23.51 64.16 22.56Q64.85 21.61 66.15 21.1Q67.44 20.59 69.26 20.59H72.76Q72.76 19.4 72.42 18.62Q72.08 17.83 71.39 17.44Q70.7 17.04 69.65 17.04Q68.45 17.04 67.58 17.63Q66.71 18.21 66.51 19.35H63.82Q63.97 17.9 64.79 16.89Q65.61 15.89 66.9 15.35Q68.18 14.81 69.66 14.81Q71.54 14.81 72.84 15.48Q74.13 16.15 74.79 17.37Q75.45 18.59 75.45 20.27V28.67H73.11L72.89 26.37Q72.62 26.93 72.2 27.4Q71.79 27.88 71.24 28.23Q70.69 28.59 69.99 28.79Q69.28 28.99 68.41 28.99ZM68.91 26.8Q69.78 26.8 70.48 26.45Q71.18 26.1 71.67 25.5Q72.17 24.9 72.43 24.14Q72.7 23.38 72.72 22.56V22.48H69.52Q68.37 22.48 67.65 22.76Q66.93 23.05 66.62 23.54Q66.3 24.03 66.3 24.67Q66.3 25.32 66.61 25.8Q66.91 26.29 67.5 26.54Q68.09 26.8 68.91 26.8ZM82.05 28.99Q80.32 28.99 79.03 28.42Q77.74 27.85 76.99 26.83Q76.24 25.81 76.08 24.45H78.8Q78.94 25.09 79.34 25.63Q79.74 26.17 80.42 26.49Q81.1 26.81 82.05 26.81Q82.94 26.81 83.5 26.55Q84.07 26.3 84.35 25.86Q84.64 25.42 84.64 24.91Q84.64 24.16 84.27 23.77Q83.9 23.37 83.18 23.15Q82.47 22.92 81.47 22.73Q80.55 22.55 79.67 22.28Q78.8 22 78.11 21.57Q77.41 21.13 77.01 20.47Q76.6 19.81 76.6 18.86Q76.6 17.69 77.22 16.77Q77.84 15.85 78.98 15.33Q80.12 14.81 81.7 14.81Q83.95 14.81 85.33 15.87Q86.7 16.94 86.94 18.9H84.33Q84.21 18 83.52 17.5Q82.83 16.99 81.67 16.99Q80.5 16.99 79.89 17.45Q79.28 17.91 79.28 18.66Q79.28 19.15 79.62 19.52Q79.97 19.9 80.66 20.17Q81.36 20.43 82.35 20.63Q83.77 20.9 84.89 21.3Q86.02 21.7 86.69 22.48Q87.37 23.26 87.36 24.72Q87.38 25.99 86.73 26.96Q86.07 27.92 84.88 28.46Q83.69 28.99 82.05 28.99ZM93.69 28.99Q91.96 28.99 90.67 28.42Q89.38 27.85 88.63 26.83Q87.88 25.81 87.72 24.45H90.44Q90.58 25.09 90.98 25.63Q91.38 26.17 92.06 26.49Q92.74 26.81 93.69 26.81Q94.58 26.81 95.14 26.55Q95.71 26.3 95.99 25.86Q96.28 25.42 96.28 24.91Q96.28 24.16 95.91 23.77Q95.54 23.37 94.83 23.15Q94.11 22.92 93.11 22.73Q92.19 22.55 91.31 22.28Q90.44 22 89.75 21.57Q89.05 21.13 88.65 20.47Q88.24 19.81 88.24 18.86Q88.24 17.69 88.86 16.77Q89.48 15.85 90.62 15.33Q91.76 14.81 93.34 14.81Q95.59 14.81 96.97 15.87Q98.34 16.94 98.58 18.9H95.97Q95.85 18 95.16 17.5Q94.47 16.99 93.31 16.99Q92.14 16.99 91.53 17.45Q90.92 17.91 90.92 18.66Q90.92 19.15 91.26 19.52Q91.61 19.9 92.3 20.17Q93 20.43 93.99 20.63Q95.41 20.9 96.53 21.3Q97.66 21.7 98.33 22.48Q99.01 23.26 99 24.72Q99.02 25.99 98.37 26.96Q97.71 27.92 96.52 28.46Q95.33 28.99 93.69 28.99Z"/><path fill="url(#ppoq)" d="M93.94 35.39 94.1 34.32Q95.23 34.32 95.76 34.05Q96.28 33.78 96.47 33.08L101.01 17.59Q100.42 18.02 99.83 18.53Q99.24 19.04 98.7 19.61L97.81 18.75Q98.59 17.89 99.56 17.09Q100.53 16.3 101.55 15.71L103 10.79H106.12L105.18 14.36Q105.61 14.28 106.03 14.23Q106.45 14.18 106.88 14.18Q109.54 14.18 111.02 15.41Q112.5 16.65 112.5 18.88Q112.5 20.66 111.6 22.23Q110.69 23.8 109.15 25.05Q107.6 26.3 105.63 27.11Q103.65 27.92 101.5 28.19L100.5 31.92Q100.4 32.33 100.34 32.6Q100.29 32.86 100.29 33.08Q100.29 33.75 100.84 34.02Q101.39 34.29 102.79 34.32L102.63 35.39ZM101.87 26.76Q103.17 26.52 104.36 25.81Q105.56 25.09 106.53 24.04Q107.49 23 108.06 21.72Q108.62 20.44 108.62 19.04Q108.62 17.54 107.95 16.65Q107.28 15.76 106.18 15.76Q105.83 15.76 105.45 15.8Q105.07 15.84 104.75 15.9ZM113.68 18.77 112.58 18.32Q112.9 17.62 113.47 16.89Q114.03 16.17 114.75 15.55Q115.46 14.93 116.24 14.54Q117.02 14.15 117.77 14.15Q118.52 14.15 118.89 14.65Q119.25 15.14 119.25 16.25Q119.25 17 119.06 17.97L119.14 18.05Q119.65 16.92 120.51 15.98Q121.37 15.04 122.38 14.46Q123.39 13.88 124.31 13.88Q125.25 13.88 125.84 14.43Q126.43 14.98 126.43 15.84Q126.43 16.6 125.93 17.11Q125.43 17.62 124.65 17.62Q124.04 17.62 123.69 17.34Q123.34 17.05 123.07 16.77Q122.8 16.49 122.42 16.49Q121.78 16.49 120.97 17.59Q120.16 18.69 119.3 20.6Q118.44 22.51 117.64 24.96L116.43 28.67H112.85L114.6 23.1Q115.22 21.11 115.61 19.96Q116 18.8 116.17 18.17Q116.35 17.54 116.35 17.19Q116.35 16.84 116.21 16.69Q116.08 16.54 115.92 16.54Q115.65 16.54 115.2 16.88Q114.76 17.21 114.34 17.73Q113.93 18.24 113.68 18.77ZM127.64 28.94Q126.65 28.94 126.11 28.5Q125.57 28.05 125.57 27.08Q125.57 26.38 125.83 25.51Q126.08 24.64 126.57 23.24L127.78 19.8Q128.15 18.69 128.3 18.22Q128.45 17.75 128.45 17.38Q128.45 17.03 128.36 16.88Q128.26 16.73 128.07 16.73Q127.72 16.73 127.24 17.19Q126.76 17.64 126.31 18.21Q125.87 18.77 125.71 19.07L124.79 18.51Q125.17 17.81 125.84 17.04Q126.51 16.27 127.36 15.61Q128.21 14.96 129.12 14.55Q130.04 14.15 130.87 14.15Q131.7 14.15 132.15 14.58Q132.59 15.01 132.59 15.9Q132.59 16.41 132.42 17.07Q132.24 17.73 131.88 18.75Q131.52 19.77 130.9 21.44L129.9 24.15Q129.87 24.26 129.74 24.6Q129.61 24.93 129.48 25.32Q129.36 25.71 129.36 25.98Q129.36 26.22 129.5 26.41Q129.63 26.6 129.93 26.6Q130.31 26.6 130.72 26.3Q131.14 26.01 131.53 25.55Q131.92 25.09 132.25 24.61Q132.59 24.13 132.81 23.75L133.75 24.31Q133.34 25.09 132.74 25.91Q132.13 26.73 131.34 27.42Q130.55 28.11 129.61 28.52Q128.66 28.94 127.64 28.94ZM132.3 10.55Q131.46 10.55 130.84 9.98Q130.22 9.42 130.22 8.5Q130.22 7.61 130.83 6.98Q131.43 6.35 132.3 6.35Q133.24 6.35 133.83 6.98Q134.42 7.61 134.42 8.47Q134.42 9.34 133.79 9.94Q133.16 10.55 132.3 10.55ZM146.31 19.31Q146.31 18.56 146.13 17.99Q145.96 17.43 145.78 16.92Q145.61 16.41 145.61 15.82Q145.61 14.15 147.22 14.15Q148.16 14.15 148.57 14.77Q148.97 15.39 148.97 16.81Q148.97 18.56 148.46 20.31Q147.95 22.05 147.05 23.6Q146.15 25.15 145 26.36Q143.86 27.57 142.57 28.25Q141.28 28.94 139.99 28.94Q138.97 28.94 138.05 28.5Q137.14 28.05 136.59 27.19Q136.04 26.33 136.04 25.09Q136.04 23.72 136.8 21.79Q137.57 19.85 139.05 17.67L138.99 17.59Q138.05 17.59 137.53 17.29Q137 17 136.68 16.7Q136.36 16.41 135.98 16.41Q135.53 16.41 135.53 16.86Q135.53 17.19 135.77 17.42Q136.01 17.64 136.25 17.9Q136.49 18.16 136.49 18.59Q136.49 19.07 136.09 19.43Q135.69 19.8 135.07 19.8Q134.4 19.8 133.99 19.31Q133.59 18.83 133.59 17.99Q133.59 17 134.09 16.13Q134.58 15.25 135.36 14.7Q136.14 14.15 137.03 14.15Q137.7 14.15 138.21 14.4Q138.73 14.66 139.2 14.92Q139.67 15.17 140.15 15.17Q140.58 15.17 140.93 14.96Q141.28 14.74 141.47 14.63Q141.84 14.36 142.21 14.26Q142.57 14.15 143.03 14.15Q143.81 14.15 143.81 14.63Q143.81 14.85 143.7 15.02Q143.59 15.2 143.35 15.45Q143.11 15.71 142.71 16.22Q141.82 17.38 141.19 18.68Q140.55 19.98 140.22 21.32Q139.88 22.65 139.88 23.86Q139.88 25.25 140.3 26.03Q140.72 26.81 141.41 26.81Q141.98 26.81 142.64 26.33Q143.3 25.85 143.94 25.04Q144.59 24.23 145.13 23.25Q145.66 22.27 145.99 21.25Q146.31 20.23 146.31 19.31ZM153.17 28.94Q151.07 28.94 149.88 27.77Q148.68 26.6 148.68 24.47Q148.68 23 149.2 21.53Q149.73 20.06 150.64 18.73Q151.56 17.4 152.74 16.37Q153.92 15.33 155.23 14.74Q156.53 14.15 157.85 14.15Q159.35 14.15 160.34 14.83Q161.32 15.52 161.32 16.65Q161.32 17.62 160.62 18.6Q159.92 19.58 158.7 20.47Q157.47 21.36 155.89 22.07Q154.3 22.78 152.52 23.24Q152.47 23.59 152.43 23.95Q152.39 24.31 152.39 24.64Q152.39 25.87 152.86 26.53Q153.33 27.19 154.19 27.19Q155.13 27.19 156.25 26.37Q157.36 25.55 158.22 24.15L159.35 24.96Q158.22 26.9 156.64 27.92Q155.05 28.94 153.17 28.94ZM152.9 21.73Q154.43 21.27 155.62 20.52Q156.8 19.77 157.49 18.81Q158.17 17.86 158.17 16.81Q158.17 15.68 157.31 15.68Q156.67 15.68 156.02 16.23Q155.37 16.78 154.77 17.68Q154.16 18.59 153.68 19.65Q153.2 20.71 152.9 21.73ZM157.74 11.16H155.94L159.11 7.96Q159.65 7.43 160.08 7.12Q160.51 6.81 161.02 6.81Q161.64 6.81 162.08 7.21Q162.53 7.61 162.53 8.18Q162.53 8.56 162.27 8.86Q162.02 9.17 161.48 9.42Z"/></svg>
```
