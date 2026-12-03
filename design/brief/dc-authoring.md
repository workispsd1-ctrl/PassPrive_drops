# Authoring .dc.html artboards (Design canvas) — rules + what is verified to work

Every artboard is ONE self-contained file `project/<Name>.dc.html`. Each artboard runs in its own sandboxed iframe on the canvas (frame = `w` x `h` from the index); in the full-window "focused" view the same file fills the window and scrolls like a real page.

## Skeleton (copy exactly; the `support.js` line must stay verbatim)

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Short screen name</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..900;1,9..40,400..900&family=Libre+Baskerville:ital,wght@0,700;1,400;1,700&display=swap">
<style>
body{margin:0}
/* design-system classes, responsive (container query) rules, keyframes, hover/focus states */
</style>
</helmet>
<div class="pp-root" style="..."> ... all markup ... </div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":6000}}'>
class Component extends DCLogic {
  constructor(p){ super(p); this.state = { }; }
  renderVals() { return { }; }
}
</script>
</body>
</html>
```

## Hard rules (each fails silently if broken)

- Close every non-void element, quote every attribute. No self-closing custom tags. No capitalised tags.
- All UI is markup inside `<x-dc>`. NEVER build UI from script (`innerHTML`, `appendChild`, `document.createElement`). Script may only: keep state, return values/handlers from `renderVals()`, and toggle classes on existing elements (for scroll reveals).
- `{{ hole }}` is a dotted lookup into what `renderVals()` returned. Never an expression (`{{ a + b }}`, `{{ !x }}`, `{{ fn() }}` all fail). Compute in `renderVals()` and expose by name.
- Attributes: `x="literal"` string; `x="{{ path }}"` raw value (function, number, boolean, style object); `x="a {{p}} b"` interpolated string. `class`/`for` map automatically.
- Events are JSX camelCase whole-value attributes: `onClick="{{ next }}"`, `onChange="{{ setPhone }}"`, `onKeyDown`, `onSubmit`, `onFocus`... Per-item handlers in loops: attach one to each item in `renderVals()` and bind `onClick="{{ item.pick }}"`.
- Branch: `<sc-if value="{{ cond }}" hint-placeholder-val="{{ true }}">…</sc-if>` (no else: expose the inverse flag too). Repeat: `<sc-for list="{{ items }}" as="item" hint-placeholder-count="3">…{{ item.label }}…</sc-for>`. Always set the `hint-*` attributes.
- A state-driven `style` may be bound as an object: `style="{{ btnStyle }}"` with `btnStyle: { background: '#ff4e08', borderRadius: '100px' }` (camelCase keys). A state-driven class: `class="pp-step {{ stepClass }}"`.
- Logic is classic JS: `class Component extends DCLogic` with `this.props`, `this.state`, `this.setState`, lifecycle (`componentDidMount`, `componentWillUnmount`) but NO `render()`. No imports, no TypeScript.
- `data-props` is single-quoted JSON on the script tag; write `&amp;` for `&` and `&#39;` for a single quote inside it. Always include `"$preview":{"width":W,"height":H}`. Declare only a few real levers as tweaks (never copy).
- Copy stays literal text in the markup (not props, not `renderVals()` strings) unless it is genuinely state/data.
- Network: nothing loads except ONE Google Fonts `css2` `<link>` in `<helmet>` and uploaded asset URLs of the form `/_blob/<id>`. No other URLs for images/fonts/scripts, no `data:` URIs, no iframes/object/embed, no global keydown handlers.
- Images: `<img src="/_blob/<id>" alt="...">` or `url(/_blob/<id>)` inside a `<helmet><style>` rule (never `url()` in an inline `style=""`). Use ONLY ids listed in `blobs/assets.md`.
- Icons: inline stroke SVG (`aria-hidden="true"` when decorative). NEVER emoji. Avoid `<defs>` ids where a CSS gradient can do the job; if an SVG needs a gradient id make the id unique per file and never put that SVG inside something that can be `display:none`.
- Accessible as drawn: real `<button>`, `<a href>`, `<input>` with a `<label for>`; `aria-label` on icon-only buttons; touch targets at least 44px; text contrast at least 4.5:1 (3:1 from 24px bold). Visible `:focus-visible` ring.
- Child components: `<dc-import name="DropTile" initial-step="code" hint-size="520px,640px"></dc-import>` mounts sibling file `DropTile.dc.html`; other attributes arrive as camelCase props (`this.props.initialStep`). Never a prop called `name`.
- Links between artboards: `<a href="Other.dc.html">` (style the `<a>` as the button). In-page anchors `href="#id"` scroll within the artboard.

## Page (landing page) rules

- A PAGE has a fluid root: no fixed px width on the root; sections use a `max-width` container with side padding; heights in px/rem (never `vh`, never `%` root height).
- Responsiveness: use CONTAINER QUERIES, not media queries (the page is also shown at 390px inside another artboard). Put `container-type:inline-size` on the root (`.pp-root`) and write `@container (max-width: 900px){…}` / `@container (max-width: 560px){…}` rules against classes. Verified working.
- Grids that must collapse use classes + container queries (or `repeat(auto-fit, minmax(min(280px,100%),1fr))`).
- No `position:fixed`. Anything overlay-like must be `position:absolute` inside its section, or (preferred) happen inline in place. `position:sticky` is fine.
- Animations: `@keyframes` and transitions in the helmet `<style>` are fine. Use the curve `cubic-bezier(0.22,1,0.36,1)`; animate only `transform` and `opacity`; wrap motion in `@media (prefers-reduced-motion: no-preference){…}`.
- Scroll reveals must be progressive enhancement: content is VISIBLE by default. In `componentDidMount` add a class (e.g. `pp-js`) to the root via a ref, and only then hide-and-reveal with an `IntersectionObserver` that adds `.in` (see snippet). If the script never runs, nothing is hidden.
- Scroll-linked parallax: CSS only, `@supports (animation-timeline: view()) { .pp-par{ animation: ppPar linear both; animation-timeline: view(); animation-range: entry 0% exit 100%; } }`. The static (no-scroll) rendering must still look composed, because on the canvas the whole page is visible at once with no scrolling.
- Get DOM nodes through refs, never `document.querySelector` on the whole document: `rootRef: (el) => { this._root = el; }` bound as `ref="{{ rootRef }}"`, then `this._root.querySelectorAll('[data-reveal]')`.

```js
componentDidMount(){
  const root = this._root; if (!root) return;
  const els = root.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) return;
  root.classList.add('pp-js');
  this._io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); this._io.unobserve(en.target); } }), { threshold: 0.12 });
  els.forEach((e) => this._io.observe(e));
}
componentWillUnmount(){ if (this._io) this._io.disconnect(); }
```
```css
@media (prefers-reduced-motion: no-preference){
  .pp-js [data-reveal]{opacity:0;transform:translateY(32px)}
  .pp-js [data-reveal].in{opacity:1;transform:none;transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
}
```

Caveat (verified): classes added from script (`in`, `lit`, `pp-js`) survive re-renders ONLY on elements whose `class` attribute is a plain literal. Never put `data-reveal` / `data-word` on an element whose class contains a `{{ hole }}`: a state change rewrites its class and drops the script-added one. Form `onSubmit="{{ submit }}"` with `e.preventDefault()` works; `onKeyDown` works.

A word-by-word "tagline reveal" works like this: an `<sc-for>` of `<span class="pp-word" data-word="1">{{ w.t }} </span>`, CSS `.pp-word{opacity:.3;transition:opacity .5s cubic-bezier(.22,1,.36,1)} .pp-word.lit{opacity:1}`, and a second IntersectionObserver with `rootMargin:'0px 0px -40% 0px'` adding `.lit`. Without script the words must be fully visible: scope the dim state under `.pp-js`.

## Two viewing modes: design for both

1. **Canvas mode**: the artboard sits on the canvas in a frame exactly as tall as the whole page. Nothing scrolls; the whole page is visible at once. Emulate it locally with a viewport as tall as the page (`shot.js <url> out.png 1440 <pageHeight> 0`).
2. **Focused / Play mode**: the same file fills the window and scrolls like a real page (`shot.js <url> out.png 1440 900 0` for the first screen, `... 1` for the full page).

Consequences:
- Anything revealed by an IntersectionObserver with a negative `rootMargin` (the word-by-word tagline) would stay dim forever in canvas mode. In `componentDidMount`, if `document.documentElement.scrollHeight <= window.innerHeight * 1.2` (the frame shows practically the whole page), add the final classes (`in`, `lit`) to everything at once and skip the observers. Verified: this works per component, at any nesting depth.
- Scroll-driven parallax (`animation-timeline: view()`) is frozen at some arbitrary progress in canvas mode: keep offsets small and symmetric (for example from `translateY(40px)` to `translateY(-40px)`) so every frozen position still looks composed, and never animate opacity with it.
- No element may depend on scrolling to become visible or legible.

## Components and files

- Every `.dc.html` file is shown on the canvas as its own artboard, imported components included. So a component must render correctly ALONE: its own `<helmet>` carries the fonts `<link>`, the shared BASE block (design tokens as CSS custom properties on the `.pp` class, base type, buttons, chips) and its own styles. Put class `pp` on the root element of every file (tokens + `font-family` + `color` live there).
- A component's helmet styles are re-applied inside any file that imports it, so prefix every class with a short per-file prefix (`dt-` for DropTile, `hero-`, `tier-` ...) and never style bare tags (`h2{}`, `button{}`, `img{}`) except `body{margin:0}`. The BASE block is identical in every file, so repeating it is harmless.
- Verified with the real runtime: imports nest at least four levels deep (Mobile → Main → section → DropTile); each level's helmet styles and container queries apply; `href="#id"` jumps to an id that lives in another component; each component runs its own `componentDidMount` (so each section does its own scroll reveals on its own root via its own ref) and keeps its own state.
- `position:fixed` is forbidden. A flow that changes screen does so in place (state + `<sc-if>` per screen).
- Write every `.dc.html` yourself with the Write tool (then Edit to extend); never generate a `.dc.html` with a script. Keep one file under about 60 KB: split a long page into section components.
- An element that gets classes from script (`in`, `lit`) must have a plain literal `class` attribute.

## Controlled inputs (verified)

```html
<label for="pp-phone">Mobile number</label>
<input id="pp-phone" inputmode="numeric" autocomplete="tel-national" value="{{ phone }}" onChange="{{ setPhone }}" placeholder="5xxx xxxx">
<input type="checkbox" id="pp-agree" checked="{{ agreed }}" onChange="{{ toggleAgree }}">
<button disabled="{{ cannotContinue }}" onClick="{{ sendCode }}">Send my code</button>
```
```js
setPhone: (e) => this.setState({ phone: e.target.value.replace(/[^\d ]/g, '').slice(0, 9) }),
toggleAgree: () => this.setState({ agreed: !this.state.agreed }),
```
OTP boxes: an `<sc-for>` over `digits` where each item carries `v`, `label` and a `set` handler works.

## Local preview (use it constantly; judge screenshots, not code)

- Start a server for a folder that contains `project/`: `node <S>/tools/serve.js <folder> <port> &` (maps `/support.js` to the real canvas runtime and `/_blob/<id>` to local files through `<S>/blobs/map.json`). Pick your own port.
- Screenshot: `node <S>/tools/shot.js "http://localhost:<port>/Main.dc.html" <out.png> <width> <height> <full 1|0> <deviceScaleFactor>` prints page size and any console/network errors (there must be none). Full-page shots are tall: crop/resize with PIL before viewing (view at most about 1440x1600 px per image), and look at EVERY part.
- For interaction checks write a small Playwright script (click through the redeem flow, type a number, tick consent, enter the OTP, read the resulting text).
- `<S>` = <scratch>
