// usage: node validate-test.js [dsf=1]  -> drives every state of Validate.dc.html and screenshots each
const { chromium } = require('playwright');
const S = '<scratch>/build/shots/';
const URL = 'http://localhost:4720/Validate.dc.html';
(async () => {
  const dsf = +(process.argv[2] || 1);
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 834, height: 1112 }, deviceScaleFactor: dsf });
  const p = await ctx.newPage(); const errs = []; const out = {};
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 300)); });
  p.on('pageerror', e => errs.push('pageerror: ' + String(e).slice(0, 300)));
  p.on('requestfailed', r => errs.push('reqfailed: ' + r.url().slice(0, 160)));
  p.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url().slice(0, 160)); });
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(900);
  const state = () => p.getAttribute('.val-result', 'data-state');
  const txt = () => p.evaluate(() => document.querySelector('.val-result').innerText.replace(/\s+/g, ' ').trim().slice(0, 160));
  const shot = async (n) => { await p.waitForTimeout(1500); await p.screenshot({ path: S + n }); };
  const key = (k) => p.click('.val-key[data-key="' + k + '"]');
  const size = await p.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight, rootH: document.querySelector('.val-root').offsetHeight }));
  out.size = size;
  out.idle = [await state(), await txt()]; await shot('validate-idle.png');
  // fewer than 6 digits + Check code -> idle hint with nudge
  for (const k of ['4', '8', '2']) await key(k);
  await key('check'); await p.waitForTimeout(200);
  out.short = [await state(), await p.locator('[data-short]').innerText().catch(() => 'NO NUDGE')]; await shot('validate-short.png');
  // finish the valid code with the on-screen keypad: auto-check on the 6th digit
  for (const k of ['9', '1', '7']) await key(k);
  await p.waitForTimeout(200);
  out.valid = [await state(), await txt()]; await shot('validate-valid.png');
  await p.click('text=Mark as redeemed'); await p.waitForTimeout(120);
  await p.screenshot({ path: S + 'validate-done-mid.png' });
  out.done = [await state(), await txt()]; await shot('validate-done.png');
  out.doneRows = await p.evaluate(() => [...document.querySelectorAll('.val-row')].map(r => r.innerText.replace(/\s+/g, ' ').trim()));
  out.plus = await p.locator('.val-plus').count();
  // undo -> back to valid, row and +1 gone
  await p.click('text=Undo'); await p.waitForTimeout(300);
  out.undo = [await state(), await p.locator('.val-plus').count(), await p.locator('.val-row').count()];
  await p.click('text=Cancel'); await p.waitForTimeout(200);
  out.cancel = [await state(), await p.inputValue('.val-input')];
  // typed with the hardware keyboard into the real input
  await p.click('.val-input'); await p.keyboard.type('482917'); await p.waitForTimeout(200);
  out.typedValid = await state();
  await p.click('text=Mark as redeemed'); await p.waitForTimeout(300);
  await p.click('text=Next code'); await p.waitForTimeout(200);
  out.next = [await state(), await p.inputValue('.val-input'), await p.evaluate(() => document.activeElement && document.activeElement.className)];
  // same code again -> already used (by this session)
  await p.keyboard.type('482917'); await p.waitForTimeout(200);
  out.reuse = [await state(), await txt()];
  // typing a digit on a full field starts a new code; 111111 -> already used
  await p.keyboard.type('111111'); await p.waitForTimeout(200);
  out.used = [await state(), await txt(), await p.inputValue('.val-input')]; await shot('validate-used.png');
  // paste a wrong code
  await p.click('text=Next code'); await p.waitForTimeout(150);
  await p.fill('.val-input', 'COCO 482 971'); await p.waitForTimeout(200);
  out.notfound = [await state(), await txt()]; await shot('validate-notfound.png');
  await key('back'); await p.waitForTimeout(150);
  out.afterBack = [await state(), await p.inputValue('.val-input')];
  await p.click('.val-link'); await p.waitForTimeout(150);
  out.afterClear = [await state(), await p.inputValue('.val-input')];
  // overflow check: anything wider than the root or text clipped
  out.overflow = await p.evaluate(() => { const bad = []; document.querySelectorAll('.val-root *').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.right > 834.5 || r.left < -0.5) && !e.closest('[aria-hidden="true"]')) bad.push(e.className + ':' + Math.round(r.left) + '-' + Math.round(r.right)); }); return bad.slice(0, 8); });
  out.errs = errs;
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
