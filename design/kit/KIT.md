# PassPrivé "Privé Drops": designer's kit (foundation v1)

Kit files, all under `<scratch>/build/`: `BASE.css` (tokens + primitives, pasted into every file), this `KIT.md`, `kit/fx.css` (REQUIRED companion: the CSS of every motif below, one block per motif, 8 KB), `kit/fx-canopy.html`, and `project/Kit.dc.html` (every snippet below, working).
Look first: `shots/hero-desk-fold.png`, `hero-desk-full.png`, `hero-mob-full.png`, `tile-*.png`, `kit-sheet.png`.

**The idea.** Night falls on the first fold, then the page wakes into a bright Mauritian Christmas day. Night = navy into night green, fairy lights, gold baubles, gift-wrapped doors, the tile as the lit window. Day = peach and white grounds; the festive accents are the flamboyant in vermilion bloom, petals, keyhole baubles and gold. Dark returns twice (app stage, merchant close).

| Section | Ground |
|---|---|
| Hero | `var(--pp-grad-night)`, bottom corners `--pp-r-xl`, then a white 1-2-3 band with a peach dawn glow at its top |
| Tiers | `var(--pp-warm)` |
| Statement, FAQ | `#fff` |
| AppShow | `var(--pp-grad-navy)` stage, top corners `--pp-r-xl`, on white |
| Partners | `var(--pp-wash)` |
| Merchants | `linear-gradient(180deg,var(--pp-navy),var(--pp-green-9))`, top corners `--pp-r-xl`, one `fx-gl` garland; footer `var(--pp-black)` |

## 1. File skeleton

`<style>` starts with `build/BASE.css` pasted verbatim (from `body{margin:0}` to `/* END BASE */`), then your rules with your own prefix. Never edit BASE in place; never style bare tags.

```html
<section class="pp xx-root" id="membership" ref="{{ rootRef }}">
<div class="pp-wrap pp-sec"> ... </div>
</section>
```
```css
.xx-root{container:xx / inline-size;position:relative;background:var(--pp-warm)}
@container xx (max-width:1120px){ /* one column */ }
@container xx (max-width:560px){ /* phone: its own composition */ }
```
`pp-wrap` = 1200 column with fluid gutter `--pp-gut` (120 at 1440, 69 at 900, 20 at 390). `pp-sec` = vertical padding 132 at 1440, 68 at 390. On a dark panel add class `pp-on-dark` (gold focus ring). Check 1440, 900, 390, 360.

Tokens (all on `.pp`): `--pp-orange` `-orange-d` (hover) `-orange-t` (text-safe orange for small type on light) `-peach` `-blue` `-ink` `-muted` `-navy` `-navy-2` `-navy-3` `-warm` `-wash` `-hair` `-line` `-black` `-on-dark` · festive `--pp-gold` `-gold-l` `-gold-d` `-gold-ink` (gold text on light) `-cream` `-green-9/8/7/5` `-verm` `-lip` · gradients `--pp-grad` (CTA) `-grad-text` `-grad-dawn` (peach to gold, serif on dark) `-grad-blue` (app Book Now) `-grad-gold` `-grad-navy` `-grad-night` `-grad-xmas` (ribbon green) · radii `--pp-r-chip` 9 `-sm` 14 `-md` 24 `-lg` 32 `-xl` 48 `-pill` · shadows `--pp-sh-1/2/3` `-sh-cta` · `--pp-ease` `--pp-sans` `--pp-serif` `--pp-gut`.

## 2. Primitives (already in BASE)

Section heading: chip, two-part heading, at most one sentence. Gaps: chip to h2 18 to 20, h2 to lead 14 to 18, then 30 to the next block.
```html
<p class="pp-chip">Founding membership · pre-sale</p>
<h2 class="pp-h2" style="margin-top:20px">50% off.<span class="pp-serif">100% back in Privé Credits.</span></h2>
<p class="pp-lead" style="margin-top:14px">Whatever you pay today comes back as Privé Credits when the app launches.</p>
```
On dark (`pp-tg pp-tg--dawn` gives the peach-to-gold serif; plain `pp-h2--dark` serif is pale gold; `pp-tg` alone is the corporate blue-to-orange text gradient for light grounds):
```html
<p class="pp-chip pp-chip--dark">For merchants</p>
<h2 class="pp-h2 pp-h2--dark" style="margin-top:20px">Want to be<span class="pp-serif pp-tg pp-tg--dawn">the next drop?</span></h2>
<p class="pp-lead pp-lead--dark" style="margin-top:14px">Fill your quiet tables with new regulars.</p>
```
Buttons: 56 px pill, `--sm` 44 px, `--full` full width. Gradient = THE primary action (Redeem, Get Black); orange = app-style; blue = merchants / nav; line = secondary; gold = on dark. Hover lift and shine are built in.
```html
<a class="pp-btn" href="#drop">Redeem deal<svg class="pp-arrow" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#fff"/><path d="M7.5 12h8.6M12.6 8.2l3.8 3.8-3.8 3.8" fill="none" stroke="#e24400" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
<a class="pp-btn pp-btn--orange" href="#drop">Book now</a>
<a class="pp-btn pp-btn--blue" href="#merchants">I'm interested</a>
<a class="pp-btn pp-btn--line" href="#membership">Get Starter · MUR 100</a>
<a class="pp-btn pp-btn--gold" href="#membership">Get Black · MUR 7,000</a>
<a class="pp-btn pp-btn--blue pp-btn--sm" href="#drop">Redeem deal</a>
```
Category pill, dashed stat chip (with the coin, and `--lg` for numbers), placeholder, quiet link, kicker, and their dark variants:
```html
<span class="pp-cat">Dining</span>
<span class="pp-stat"><img src="/_blob/5339564ee3e5e5fa1c7a797c406c5ce7" alt="">1 plate <b>+</b> 1 mocktail</span>
<span class="pp-stat pp-stat--lg"><b><span class="pp-ph">[MERCHANTS]</span></b> partners</span>
<span>Until <span class="pp-ph">[END DATE]</span></span>
<a class="pp-link" href="#how">How it works</a>
<p class="pp-kicker">Coming with the app</p>
<span class="pp-cat pp-cat--dark"><img src="/_blob/5339564ee3e5e5fa1c7a797c406c5ce7" alt="">Cashback</span>
<span>Lands <span class="pp-ph">[DATE]</span></span>
<a class="pp-link pp-link--dark" href="#how">How it works</a>
<p class="pp-kicker pp-kicker--dark">Coming with the app</p>
```
Every bracketed unknown is wrapped in `pp-ph`, everywhere, with no other styling. Also: `pp-card` (white, radius 24, hairline, soft shadow), `pp-sr` (screen-reader only).

Scale at 1440 / 390: hero h1 55 + 64 / 30 + 35; tile headline 55 + 42; `pp-h2` 44 / 30; card title 22 to 25 at 800 with a serif italic second line; lead 18 / 16; body 15.5 to 16; small 13 minimum (only uppercase tracked micro-labels go to 10 to 12). Rhythm: 30 between blocks in a column, 24 between cards (12 on phone), 68 column gap (40 when tight). Radii: chip 9, inputs 14, cards 24, feature cards and the tile 32 (media inside = radius minus padding), section corners 48 (32 on phone), step pictures `26px 9px 26px 9px`. Lit-window frame around a hero object on dark: `padding:6px;border-radius:38px;background:linear-gradient(180deg,rgba(249,210,90,.2),rgba(249,210,90,.07));box-shadow:inset 0 0 0 1px rgba(249,210,90,.7),0 0 34px 2px rgba(255,214,140,.3),0 0 110px rgba(249,210,90,.26),0 40px 90px rgba(0,0,0,.5)`.

The tile: `<dc-import name="DropTile" initial-step="deal" hint-size="480px,760px"></dc-import>` (steps deal, phone, otp, code, venue, used, soldout; heights at 460 wide: 738, 704, 541, 816, 492, 453, 607). Give it 440 px or more for the desktop composition; under 421 px it switches to the phone one.

## 3. Festive motifs (`fx-`)

Markup is below; the CSS of each motif is the block of the same name (`/* bauble */`, `/* tag */` ...) in `kit/fx.css`. Paste both into your file. Keep the `fx-` names only if you paste unchanged; if you alter anything, rename `fx-` to your prefix (ids too) so nothing leaks between files. All decorative: `aria-hidden="true"`, `pointer-events:none`, never over text, the logo, a photo, a CTA or a field. One lead motif per fold.

**Defs (once per file, first child of your root):** glyph `#fx-g`, sparkle `#fx-sp`, petal `#fx-pet`, wrapping paper `#fx-paper-g` (green), `-p` (peach), `-n` (navy). Never inside anything that can be `display:none`.
Copy the `<svg class="fx-defs">` block from `project/Kit.dc.html` (2.6 KB; CSS block `/* glyph */`). Drop the patterns you do not use.

**Keyhole bauble on a gold string.** Absolutely positioned; set `left` (or `right`), string `--len`, ball `--size`; `top:0` is where the string starts (a section edge, a card top, the canopy). Colourways: `--gold` (navy glyph), `--orange`, `--verm`, `--night` (gold rim, Privé Black), `--green` (Starter), `--blue` (Plus). A number instead of the glyph: replace the svg with `<b>1</b>` (white, 800).
```html
<span class="fx-bauble fx-bauble--gold" style="left:30px;--len:70px;--size:56px" aria-hidden="true"><i><svg viewBox="0 0 25.56 27.78"><use href="#fx-g"/></svg></i></span>
<span class="fx-bauble fx-bauble--orange" style="left:100px;--len:96px;--size:46px" aria-hidden="true"><i><b>1</b></i></span>
```
The CSS draws string, cap and ball, and gives one settle-sway on load.

**Gold gift tag** (codes, credits). Size with `font-size`; rotate a few degrees on paper.
```html
<span class="fx-tagwrap"><span class="fx-tag" role="img" aria-label="A gift tag with a code on it"><small>Your code</small>COCO 482 917</span></span>
```

**Gold ribbon tab** (hangs over the top edge of a `position:relative` card).
```html
<div class="fx-tab" aria-hidden="true"><span>Drop <b>01</b></span></div>
```

**Fairy-light garland** (dark grounds only). Put `fx-eave` right under the edge it hangs from; `--gl-n` swags across (6 desktop, 4 tablet, 2 phone), `--gl-sag` depth. Needs `fxSwags: [1,2,3,4,5,6]` in `renderVals()`. Keep 14 px or more of clear air between the lowest bulb and any chip or heading.
```html
<div class="fx-eave" aria-hidden="true"><div class="fx-gl"><sc-for list="{{ fxSwags }}" as="s" hint-placeholder-count="6"><div class="fx-swag"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0Q50 200 100 0" vector-effect="non-scaling-stroke"/></svg><i class="fx-bulb"></i><i class="fx-bulb"></i><i class="fx-bulb"></i><i class="fx-bulb"></i><i class="fx-bulb"></i><i class="fx-bulb"></i></div></sc-for></div></div>
```
The CSS draws the eave hairline, the cable and six bulbs per swag (gold, pale, orange, peach, blue) with a slow twinkle.

**Four-point sparkle** (gold on dark, `--pp-gold-d` on light; 9 to 17 px, a handful per fold) and **flamboyant petal** (`#ee3a12` and `#ff7a4d`; `--w` 14 to 32 px, `--r` any angle; scatter 5 to 7 across a seam or a corner, never in a row):
```html
<svg class="fx-spark" viewBox="0 0 24 24" aria-hidden="true"><use href="#fx-sp"/></svg>
<span class="fx-petal" style="--w:26px;--r:28deg" aria-hidden="true"><svg viewBox="-16 -44 32 46"><use href="#fx-pet" fill="#ee3a12"/></svg></span>
<span class="fx-petal" style="--w:18px;--r:-62deg" aria-hidden="true"><svg viewBox="-16 -44 32 46"><use href="#fx-pet" fill="#ff7a4d"/></svg></span>
```

**Glyph wrapping paper.** Inside any `position:relative;overflow:hidden` box; the pattern carries its own ground. Peach for daylight gift boxes, green for doors and the code reveal, navy for night cards.
```html
<svg class="fx-paper" aria-hidden="true"><rect width="100%" height="100%" fill="url(#fx-paper-g)"/></svg>
```

**Advent door** (a Drop or a partner still under wraps): paper, gold ribbon cross, number, keyhole lock, caption. `--next` = the one that opens next. Opens a crack on hover.
```html
<div class="fx-door"><div class="fx-door-leaf"><svg class="fx-paper" aria-hidden="true"><rect width="100%" height="100%" fill="url(#fx-paper-g)"/></svg><b class="fx-door-no">03</b><span class="fx-door-lock" aria-hidden="true"><svg viewBox="0 0 25.56 27.78"><use href="#fx-g"/></svg></span><span class="fx-door-cap">Under wraps</span></div></div>
```
Proportion 118 x 196, radius 16; add class `fx-door--next` for the gold-rimmed one with the orange lock.

**Flamboyant canopy** (daylight sections only, never on the night fold): the full drawing with its defs and CSS is in `build/kit/fx-canopy.html` (12 KB, paste as is). It is a branch in vermilion bloom entering from the top-left corner; `fx-canopy--flip` mirrors it to the top-right. Keep headings clear of it; hang one or two `fx-bauble` from it; let two or three `fx-petal` fall below.

## 4. Phone frame for app screens

Screens are 640 x 1293 captures (see `blobs/assets.md`). Set `--w`; stagger and tilt with your own transform.
```html
<div class="fx-phone" style="--w:200px"><img src="/_blob/6640bcf701fd95091ccd61a8e639f149" alt="The app's bill summary screen with 25 Privé Credits earned"></div>
```
CSS block `/* phone */`: 8 px bezel `#0b0f1a`, radius 17% of the width, highlight edge, deep shadow; the screen is top-aligned.

## 5. Scroll reveal (progressive enhancement, canvas safe)

Add `data-reveal="1"` to elements with a literal `class`; stagger with `style="--d:.08s"`. The CSS is in BASE. Content is visible without script, and everything is revealed at once when the frame shows the whole page (canvas mode).
```js
componentDidMount() {
  const root = this._root; if (!root) return;
  const els = root.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) return;
  if (document.documentElement.scrollHeight <= window.innerHeight * 1.2) { els.forEach((e) => e.classList.add('in')); return; }
  root.classList.add('pp-js');
  this._io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); this._io.unobserve(en.target); } }), { threshold: 0.12 });
  els.forEach((e) => this._io.observe(e));
}
componentWillUnmount() { if (this._io) this._io.disconnect(); }
// in renderVals(): rootRef: (el) => { if (el) this._root = el; }
```

## 6. Ten do / don't

1. Do open every section with chip, two-part heading (sans 800 line + serif italic line), one sentence. Don't write a third line of intro.
2. Do keep one gradient pill per fold as the primary action. Don't put two gradient pills side by side; the second action is `--line` or a `pp-link`.
3. Do use orange serif only at 22 px and up. Don't set small text in `--pp-orange` on light: use `--pp-orange-t`.
4. Do wrap every bracketed unknown in `pp-ph`. Don't invent a date, a count, a partner or a rating.
5. Do hang decoration from an edge (string, eave, branch) or scatter it in the margins. Don't let it touch text, the logo, photos, CTAs or fields.
6. Do use night motifs (garland, bokeh, gold on green) on dark grounds and day motifs (canopy, petals, peach paper) on light ones. Don't mix them in one fold, and never use snow, fir, red with bright green, or anything that reads as alcohol.
7. Do show a picture where a sentence would go (photo, app screen, the coin). Don't build three identical icon cards.
8. Do keep small text at 13 px or more and 4.5:1 (`--pp-on-dark` for body on dark, `--pp-muted` on light). Don't put muted grey on navy.
9. Do compose the phone on its own (stack, reorder, shorten). Don't shrink the desktop; nothing may overflow at 390 or 360.
10. Do animate transform and opacity only, with `var(--pp-ease)`, inside `@media (prefers-reduced-motion:no-preference)`. Don't blink, loop anything large, or hide content until a script runs.
