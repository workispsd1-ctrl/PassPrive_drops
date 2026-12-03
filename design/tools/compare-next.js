// Fidelity check: the Next.js page vs the design canvas page.
// For each section root, list every element with a class (outside SVG defs) and its box; align the two
// lists by class name and report boxes that moved or changed size by more than TOL px. Also saves
// full-page screenshots of both for a pixel diff.
// usage: node compare.js <width> <outDir> [designUrl] [nextUrl]
const { chromium } = require('playwright');
const [w = '1440', out = '.', designUrl = 'http://localhost:4720/Main.dc.html', nextUrl = 'http://localhost:3100/'] = process.argv.slice(2);
const TOL = 1.5;
const ROOTS = ['#top', '#membership', '.stm-root', '#app', '#partners', '#faq', '#merchants'];

async function grab(page) {
  return page.evaluate((roots) => roots.map((sel) => {
    const root = document.querySelector(sel);
    if (!root) return { sel, missing: true, items: [] };
    const rb = root.getBoundingClientRect();
    const items = [];
    const walk = (el) => {
      if (el.tagName === 'defs' || el.tagName === 'DEFS') return;
      const cls = typeof el.className === 'string' ? el.className : (el.className && el.className.baseVal) || '';
      if (cls.trim()) {
        const b = el.getBoundingClientRect();
        items.push({ cls: cls.trim().replace(/\s+/g, ' '), tag: el.tagName.toLowerCase(), x: b.left - rb.left, y: b.top - rb.top, w: b.width, h: b.height, text: (el.childElementCount === 0 ? (el.textContent || '').trim().slice(0, 30) : '') });
      }
      for (const c of el.children) walk(c);
    };
    walk(root);
    return { sel, h: rb.height, items };
  }), ROOTS);
}

function align(a, b) {
  // longest common subsequence on class names (sections are a few hundred elements)
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i].cls === b[j].cls ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const pairs = [], onlyA = [], onlyB = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i].cls === b[j].cls) { pairs.push([a[i], b[j]]); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) onlyA.push(a[i++]);
    else onlyB.push(b[j++]);
  }
  while (i < n) onlyA.push(a[i++]);
  while (j < m) onlyB.push(b[j++]);
  return { pairs, onlyA, onlyB };
}

(async () => {
  const b = await chromium.launch();
  const res = [];
  for (const url of [designUrl, nextUrl]) {
    const ctx = await b.newContext({ viewport: { width: +w, height: 900 }, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
    p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text().slice(0, 200)); });
    await p.goto(url, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { await document.fonts.ready; });
    await p.waitForTimeout(1500);
    const data = await grab(p);
    const tag = url.includes('4720') ? 'design' : 'next';
    await p.screenshot({ path: `${out}/${tag}-${w}.png`, fullPage: true });
    res.push({ tag, data, errs, docH: await p.evaluate(() => document.documentElement.scrollHeight), sw: await p.evaluate(() => document.documentElement.scrollWidth) });
    await ctx.close();
  }
  await b.close();
  const [d, nx] = res;
  console.log(`width ${w}: design doc ${d.docH}px, next doc ${nx.docH}px, next scrollWidth ${nx.sw}`);
  console.log('console (design):', JSON.stringify(d.errs.slice(0, 5)));
  console.log('console (next):', JSON.stringify(nx.errs.slice(0, 8)));
  for (let k = 0; k < ROOTS.length; k++) {
    const A = d.data[k], B = nx.data[k];
    if (A.missing || B.missing) { console.log(ROOTS[k], 'MISSING', A.missing, B.missing); continue; }
    const { pairs, onlyA, onlyB } = align(A.items, B.items);
    const moved = pairs.filter(([x, y]) => Math.abs(x.x - y.x) > TOL || Math.abs(x.y - y.y) > TOL || Math.abs(x.w - y.w) > TOL || Math.abs(x.h - y.h) > TOL);
    console.log(`== ${ROOTS[k]}: height ${A.h.toFixed(1)} vs ${B.h.toFixed(1)}; ${pairs.length} matched, ${moved.length} differ, ${onlyA.length} only in design, ${onlyB.length} only in next`);
    moved.slice(0, 12).forEach(([x, y]) => console.log(`   ${x.tag}.${x.cls.slice(0, 50)} "${x.text}" design ${x.x.toFixed(1)},${x.y.toFixed(1)} ${x.w.toFixed(1)}x${x.h.toFixed(1)}  next ${y.x.toFixed(1)},${y.y.toFixed(1)} ${y.w.toFixed(1)}x${y.h.toFixed(1)}`));
    onlyA.slice(0, 6).forEach((x) => console.log('   only design:', x.tag, x.cls.slice(0, 60)));
    onlyB.slice(0, 6).forEach((x) => console.log('   only next:', x.tag, x.cls.slice(0, 60)));
  }
})();
