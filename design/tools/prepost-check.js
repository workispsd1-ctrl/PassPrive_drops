// Before/after check: the same file served from two builds must compute identical styles for every element.
// usage: node prepost-check.js <portBefore> <portAfter> <widths> File1 File2 ...
const { chromium } = require('playwright');
const PROPS = ['display', 'position', 'top', 'right', 'bottom', 'left', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'background-color', 'background-image', 'color', 'font-size', 'font-weight',
  'font-family', 'font-style', 'line-height', 'letter-spacing', 'border-top-left-radius', 'border-bottom-right-radius', 'box-shadow', 'fill', 'stroke', 'z-index', 'max-width', 'min-height',
  'text-align', 'row-gap', 'column-gap', 'grid-template-columns', 'flex-direction', 'justify-content', 'align-items', 'white-space', 'filter',
  'visibility', 'overflow-x', 'aspect-ratio', 'width', 'height', 'text-decoration-line', 'text-transform', 'border-top-width', 'border-top-color', 'border-top-style',
  'object-position', 'pointer-events', 'transform', 'opacity', 'outline-style', 'outline-width', 'transition-property', 'transition-duration', 'animation-name', 'cursor', 'clip-path', 'background-size', 'background-position-x'];

async function collect(page) {
  return page.evaluate((props) => {
    const els = Array.prototype.slice.call(document.body.querySelectorAll('*'));
    return els.filter((el) => el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE').map((el) => {
      const cs = getComputedStyle(el);
      const o = {};
      props.forEach((p) => { o[p] = cs.getPropertyValue(p); });
      const cls = typeof el.className === 'string' ? el.className : (el.className && el.className.baseVal) || '';
      return { tag: el.tagName.toLowerCase(), cls, s: o };
    });
  }, PROPS);
}

(async () => {
  const [pa, pb, ws, ...files] = process.argv.slice(2);
  const b = await chromium.launch();
  let total = 0;
  for (const w of ws.split(',').map(Number)) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    for (const f of files) {
      const res = [];
      for (const port of [pa, pb]) {
        const p = await ctx.newPage();
        await p.goto('http://localhost:' + port + '/' + f + '.dc.html', { waitUntil: 'networkidle' });
        await p.waitForTimeout(1800);
        res.push(await collect(p));
        await p.close();
      }
      const [a, m] = res;
      const seen = {};
      if (a.length !== m.length) console.log(w, f, 'ELEMENT COUNT DIFFERS', a.length, m.length);
      const n = Math.min(a.length, m.length);
      for (let i = 0; i < n; i += 1) {
        const diffs = [];
        PROPS.forEach((p) => { if (a[i].s[p] !== m[i].s[p]) diffs.push(p + ': ' + a[i].s[p].slice(0, 70) + ' => ' + m[i].s[p].slice(0, 70)); });
        if (diffs.length) {
          const key = a[i].cls + '|' + diffs.map((d) => d.split(':')[0]).join(',');
          seen[key] = seen[key] || { n: 0, tag: a[i].tag, cls: a[i].cls, diffs };
          seen[key].n += 1;
        }
      }
      const keys = Object.keys(seen);
      total += keys.length;
      console.log('== ' + w + ' ' + f + ': ' + n + ' elements, ' + keys.length + ' differing groups');
      keys.slice(0, 25).forEach((k) => { const g = seen[k]; console.log('   <' + g.tag + ' class="' + g.cls.slice(0, 70) + '"> x' + g.n + '\n      ' + g.diffs.slice(0, 5).join('\n      ')); });
    }
    await ctx.close();
  }
  await b.close();
  console.log('TOTAL differing groups:', total);
})();
