// usage: node shot.js <url> <out.png> [width=1440] [height=900] [full=1] [dsf=1]
const { chromium } = require('playwright');
(async () => {
  const [url, out, w = 1440, h = 900, full = '1', dsf = '1'] = process.argv.slice(2);
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dsf });
  const p = await ctx.newPage(); const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 300)); }); p.on('pageerror', e => errs.push('pageerror: ' + String(e).slice(0, 300)));
  p.on('requestfailed', r => errs.push('reqfailed: ' + r.url().slice(0, 160)));
  p.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url().slice(0, 160)); });
  await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(e => errs.push('goto: ' + e));
  await p.waitForTimeout(1200);
  if (full === '1') { await p.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } window.scrollTo(0, 0); }); await p.waitForTimeout(500); }
  await p.screenshot({ path: out, fullPage: full === '1' });
  const info = await p.evaluate(() => ({ h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth, text: document.body.innerText.slice(0, 200) }));
  console.log(JSON.stringify({ out, ...info, errs: errs.slice(0, 12) }));
  await b.close();
})();
