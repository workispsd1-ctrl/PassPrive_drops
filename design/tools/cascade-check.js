// Cascade check: every section must compute the same styles alone and inside Main.
// (Each file's helmet styles are re-applied by importers, so a later copy of a shared rule can override
// a section's single-class override. This finds every element where that happens.)
const { chromium } = require('playwright');
const SECTIONS = [
  ['Hero', '#top'], ['Tiers', '#membership'], ['Statement', '.stm-root'], ['AppShow', '#app'],
  ['Partners', '#partners'], ['Faq', '#faq'], ['Merchants', '#merchants'],
];
const PROPS = ['display', 'position', 'top', 'right', 'bottom', 'left', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'background-color', 'background-image', 'color', 'font-size', 'font-weight',
  'font-family', 'font-style', 'line-height', 'letter-spacing', 'border-top-left-radius', 'border-bottom-right-radius', 'box-shadow', 'fill', 'stroke', 'z-index', 'max-width', 'min-height',
  'text-align', 'row-gap', 'column-gap', 'grid-template-columns', 'flex-direction', 'justify-content', 'align-items', 'white-space', 'filter',
  'visibility', 'overflow-x', 'aspect-ratio', 'width', 'height', 'text-decoration-line', 'text-transform', 'border-top-width', 'border-top-color', 'border-top-style', 'object-position', 'pointer-events'];
const MOTION = ['transform', 'opacity'];

async function collect(page, sel, withMotion) {
  return page.evaluate(({ sel, props }) => {
    const root = document.querySelector(sel);
    if (!root) return null;
    const els = [root].concat(Array.prototype.slice.call(root.querySelectorAll('*')));
    return els.map((el) => {
      const cs = getComputedStyle(el);
      const o = {};
      props.forEach((p) => { o[p] = cs.getPropertyValue(p); });
      const cls = typeof el.className === 'string' ? el.className : (el.className && el.className.baseVal) || '';
      return { tag: el.tagName.toLowerCase(), cls: cls, s: o };
    });
  }, { sel, props: withMotion ? PROPS.concat(MOTION) : PROPS });
}

(async () => {
  const b = await chromium.launch();
  const widths = (process.argv[2] || '1440,390').split(',').map(Number);
  const reduced = process.argv[3] !== 'motion';
  let total = 0;
  for (const w of widths) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' });
    const main = await ctx.newPage();
    await main.goto('http://localhost:4720/Main.dc.html', { waitUntil: 'networkidle' });
    await main.waitForTimeout(2500);
    for (const [file, sel] of SECTIONS) {
      const solo = await ctx.newPage();
      await solo.goto('http://localhost:4720/' + file + '.dc.html', { waitUntil: 'networkidle' });
      await solo.waitForTimeout(1800);
      const a = await collect(solo, sel, reduced);
      const m = await collect(main, sel, reduced);
      await solo.close();
      if (!a || !m) { console.log(w, file, 'ROOT NOT FOUND', !!a, !!m); continue; }
      if (a.length !== m.length) console.log(w, file, 'ELEMENT COUNT DIFFERS', a.length, m.length);
      const seen = {};
      const n = Math.min(a.length, m.length);
      for (let i = 0; i < n; i += 1) {
        const diffs = [];
        Object.keys(a[i].s).forEach((p) => { if (a[i].s[p] !== m[i].s[p]) diffs.push(p + ': ' + a[i].s[p].slice(0, 60) + ' => ' + m[i].s[p].slice(0, 60)); });
        if (diffs.length) {
          const key = a[i].cls + '|' + diffs.map((d) => d.split(':')[0]).join(',');
          seen[key] = seen[key] || { n: 0, tag: a[i].tag, cls: a[i].cls, diffs };
          seen[key].n += 1;
        }
      }
      const keys = Object.keys(seen);
      total += keys.length;
      console.log('== ' + w + ' ' + file + ': ' + n + ' elements, ' + keys.length + ' differing groups');
      keys.slice(0, 40).forEach((k) => { const g = seen[k]; console.log('   <' + g.tag + ' class="' + g.cls.slice(0, 70) + '"> x' + g.n + '\n      ' + g.diffs.slice(0, 6).join('\n      ')); });
    }
    await ctx.close();
  }
  await b.close();
  console.log('TOTAL differing groups:', total);
})();
