// Load-order check: re-apply every stylesheet of the assembled page in reverse order (the worst case for
// duplicated shared rules) and confirm that no element's computed style changes.
// usage: node order-check.js <widths> [File=Main]
const { chromium } = require('playwright');
const PROPS = ['display', 'position', 'top', 'right', 'bottom', 'left', 'margin-top', 'margin-left', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'background-color', 'background-image', 'color', 'font-size', 'font-weight', 'font-family', 'line-height', 'letter-spacing', 'border-top-left-radius', 'box-shadow', 'fill', 'stroke',
  'z-index', 'max-width', 'min-height', 'text-align', 'row-gap', 'column-gap', 'grid-template-columns', 'flex-direction', 'justify-content', 'align-items', 'white-space', 'filter',
  'visibility', 'aspect-ratio', 'width', 'height', 'text-transform', 'border-top-width', 'border-top-color', 'object-position', 'transform', 'opacity', 'outline-style', 'transition-property', 'animation-name', 'clip-path'];

async function collect(page) {
  return page.evaluate((props) => Array.prototype.slice.call(document.body.querySelectorAll('*')).filter((el) => el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE').map((el) => {
    const cs = getComputedStyle(el); const o = {};
    props.forEach((p) => { o[p] = cs.getPropertyValue(p); });
    const cls = typeof el.className === 'string' ? el.className : (el.className && el.className.baseVal) || '';
    return { tag: el.tagName.toLowerCase(), cls, s: o };
  }), PROPS);
}

(async () => {
  const widths = (process.argv[2] || '1440,390').split(',').map(Number);
  const file = process.argv[3] || 'Main';
  const b = await chromium.launch();
  let total = 0;
  for (const w of widths) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    await p.goto('http://localhost:4720/' + file + '.dc.html', { waitUntil: 'networkidle' });
    await p.waitForTimeout(2500);
    const before = await collect(p);
    const sheets = await p.evaluate(() => {
      const styles = Array.prototype.slice.call(document.querySelectorAll('style'));
      styles.slice().reverse().forEach((s) => { const c = document.createElement('style'); c.textContent = s.textContent; document.head.appendChild(c); });
      return styles.length;
    });
    await p.waitForTimeout(600);
    const after = await collect(p);
    const seen = {};
    for (let i = 0; i < before.length; i += 1) {
      const diffs = [];
      PROPS.forEach((k) => { if (before[i].s[k] !== after[i].s[k]) diffs.push(k + ': ' + before[i].s[k].slice(0, 60) + ' => ' + after[i].s[k].slice(0, 60)); });
      if (diffs.length) { const key = before[i].cls + '|' + diffs.map((d) => d.split(':')[0]).join(','); seen[key] = seen[key] || { n: 0, tag: before[i].tag, cls: before[i].cls, diffs }; seen[key].n += 1; }
    }
    const keys = Object.keys(seen); total += keys.length;
    console.log('== ' + w + ' ' + file + ': ' + before.length + ' elements, ' + sheets + ' stylesheets re-applied in reverse, ' + keys.length + ' differing groups');
    keys.slice(0, 30).forEach((k) => { const g = seen[k]; console.log('   <' + g.tag + ' class="' + g.cls.slice(0, 70) + '"> x' + g.n + '\n      ' + g.diffs.slice(0, 5).join('\n      ')); });
    await ctx.close();
  }
  await b.close();
  console.log('TOTAL differing groups:', total);
})();
