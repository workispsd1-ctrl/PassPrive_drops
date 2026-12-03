// Measure every artboard's rendered size and report console errors and horizontal overflow.
const { chromium } = require('playwright');
const files = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  const out = {};
  for (const f of files) {
    out[f] = {};
    for (const w of [1440, 390, 360]) {
      const p = await b.newPage({ viewport: { width: w, height: 700 } });
      const errs = [];
      p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
      p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
      p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url().slice(-60)); });
      await p.goto('http://localhost:4720/' + f + '.dc.html', { waitUntil: 'networkidle' });
      await p.waitForTimeout(1500);
      const m = await p.evaluate(() => {
        const r = document.querySelector('.pp');
        const de = document.documentElement;
        return { h: Math.ceil(r.getBoundingClientRect().height), docH: de.scrollHeight, sw: de.scrollWidth };
      });
      out[f][w] = { h: m.h, docH: m.docH, overflowX: m.sw > w ? m.sw : 0, errs };
      await p.close();
    }
  }
  await b.close();
  for (const f of files) console.log(f, JSON.stringify(out[f]));
})();
