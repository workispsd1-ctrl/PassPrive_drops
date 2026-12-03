const { chromium } = require('playwright');
(async () => {
  const S = '<scratch>/build/shots/';
  const b = await chromium.launch(); const errs = [];
  const mk = async (w, h, opts = {}) => { const ctx = await b.newContext({ viewport: { width: w, height: h }, ...opts }); const p = await ctx.newPage(); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 200)); }); p.on('pageerror', e => errs.push('pageerror: ' + String(e).slice(0, 200))); p.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url().slice(0, 120)); }); return p; };
  // 1 interactions
  let p = await mk(1440, 900);
  await p.goto('http://localhost:4720/Tiers.dc.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  const read = () => p.evaluate(() => ({ tkt: document.querySelector('.tier-tkt').innerText.replace(/\s+/g, ' '), got: document.querySelector('.tier-got').innerText.replace(/\s+/g, ' '), label: document.querySelector('.tier-eq').getAttribute('aria-label'), pressed: [...document.querySelectorAll('.tier-opt')].map(e => e.getAttribute('aria-pressed') + '/' + e.className), js: document.querySelector('.tier-root').className, ins: [...document.querySelectorAll('[data-reveal]')].map(e => e.classList.contains('in')) }));
  console.log('default', JSON.stringify(await read()));
  await p.click('.tier-opt >> nth=1'); await p.waitForTimeout(700); console.log('plus', JSON.stringify(await read()));
  await p.screenshot({ path: S + '_tiers/eq-plus.png', clip: { x: 760, y: 0, width: 680, height: 500 } });
  await p.click('.tier-opt >> nth=0'); await p.waitForTimeout(700); console.log('starter', JSON.stringify(await read()));
  await p.screenshot({ path: S + '_tiers/eq-starter.png', clip: { x: 0, y: 0, width: 1440, height: 500 } });
  await p.hover('.tier-card--black'); await p.waitForTimeout(700); console.log('hover black', JSON.stringify((await read()).tkt));
  console.log('links', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.tier-cta')].map(a => a.getAttribute('href') + ' | ' + a.innerText.trim()))));
  // keyboard focus ring
  await p.focus('.tier-card--black .tier-cta'); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); await p.waitForTimeout(300);
  const bb = await (await p.$('.tier-card--black')).boundingBox(); await p.evaluate((y) => window.scrollTo(0, y - 100), bb.y); await p.waitForTimeout(900);
  await p.screenshot({ path: S + '_tiers/focus.png', clip: { x: 780, y: 500, width: 660, height: 400 } });
  // 2 canvas mode
  p = await mk(1440, 1425); await p.goto('http://localhost:4720/Tiers.dc.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(4000);
  console.log('canvas', JSON.stringify(await p.evaluate(() => ({ js: document.querySelector('.tier-root').className, ins: [...document.querySelectorAll('[data-reveal]')].map(e => e.classList.contains('in') + ':' + getComputedStyle(e).opacity) }))));
  await p.screenshot({ path: S + 'tiers-canvas.png' });
  p = await mk(390, 2470, { deviceScaleFactor: 1 }); await p.goto('http://localhost:4720/Tiers.dc.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(3000);
  console.log('canvas mob', JSON.stringify(await p.evaluate(() => ({ ins: [...document.querySelectorAll('[data-reveal]')].map(e => getComputedStyle(e).opacity) }))));
  // 3 reduced motion, scroll mode: first screen only
  p = await mk(1440, 900, { reducedMotion: 'reduce' }); await p.goto('http://localhost:4720/Tiers.dc.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(600);
  console.log('reduced', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('[data-reveal]')].map(e => getComputedStyle(e).opacity))));
  await p.screenshot({ path: S + '_tiers/reduced.png' });
  console.log('errs', JSON.stringify(errs));
  await b.close();
})();
