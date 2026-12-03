// Checkout flow test: select each tier, check every amount, pay (error without a method, then success), confirmation, start over.
// usage: node checkout-test.js   (exit code 1 on any failed check)
const { chromium } = require('playwright');
const URL = 'http://localhost:4720/Checkout.dc.html';
const T = {
  starter: { now: '100', was: '', credits: '100', word: 'Starter' },
  plus: { now: '4,000', was: '8,000', credits: '4,000', word: 'Plus' },
  black: { now: '7,000', was: '14,000', credits: '7,000', word: 'Black' }
};
const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();
(async () => {
  const b = await chromium.launch();
  let fails = 0; const errs = [];
  const ok = (cond, msg) => { if (!cond) { fails++; console.log('FAIL', msg); } };
  for (const [vw, vh] of [[1440, 1000], [390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: vw, height: vh } });
    const p = await ctx.newPage();
    p.on('console', m => { if (m.type() === 'error') errs.push(vw + ' console: ' + m.text().slice(0, 200)); });
    p.on('pageerror', e => errs.push(vw + ' pageerror: ' + String(e).slice(0, 200)));
    p.on('response', r => { if (r.status() >= 400) errs.push(vw + ' ' + r.status() + ' ' + r.url().slice(0, 120)); });
    const txt = async (sel) => norm(await p.locator(sel).first().innerText());
    const railState = async () => p.$$eval('.co-rs', els => els.map(e => (e.classList.contains('is-done') ? 'done' : e.classList.contains('is-on') ? 'on' : 'todo')).join(','));
    await p.goto(URL, { waitUntil: 'networkidle' });
    await p.waitForTimeout(600);
    // initial state: Black preselected, rail 1 done / 2 on
    ok(await p.locator('#co-t-black').isChecked(), vw + ' black preselected');
    ok((await railState()) === 'done,on,todo', vw + ' rail at load: ' + (await railState()));
    ok((await txt('[data-co="paylabel"]')) === 'Pay MUR 7,000', vw + ' pay label at load: ' + (await txt('[data-co="paylabel"]')));
    ok((await p.evaluate(() => document.documentElement.scrollWidth)) <= vw, vw + ' no horizontal overflow');
    for (const k of ['starter', 'plus', 'black']) {
      await p.locator('[data-tier="' + k + '"]').click();
      await p.waitForTimeout(120);
      const t = T[k];
      ok(await p.locator('#co-t-' + k).isChecked(), vw + ' ' + k + ' radio checked');
      ok((await p.$$eval('.co-tier.is-on', e => e.length)) === 1, vw + ' ' + k + ' exactly one row on');
      ok((await txt('[data-co="paylabel"]')) === 'Pay MUR ' + t.now, vw + ' ' + k + ' pay label: ' + (await txt('[data-co="paylabel"]')));
      ok((await txt('[data-co="paytotal"]')) === 'MUR ' + t.now, vw + ' ' + k + ' pay total');
      ok((await txt('[data-co="total"]')) === 'MUR ' + t.now, vw + ' ' + k + ' bill total');
      ok((await txt('[data-co="was"]')) === 'MUR ' + (t.was || t.now), vw + ' ' + k + ' bill first line: ' + (await txt('[data-co="was"]')));
      ok((await p.locator('[data-co="save"]').count()) === (t.was ? 1 : 0), vw + ' ' + k + ' discount row presence');
      if (t.was) ok((await txt('[data-co="save"]')).endsWith('MUR ' + t.now), vw + ' ' + k + ' discount amount');
      ok((await txt('.co-coin-big')) === t.credits + 'PrivéCredits', vw + ' ' + k + ' coin banner: ' + (await txt('.co-coin-big')));
      ok(norm(await p.locator('[data-co="credits-sr"]').textContent()) === t.credits + ' Privé Credits back at launch', vw + ' ' + k + ' coin banner (read aloud)');
      ok((await txt('[data-co="after"]')) === 'Comes back as ' + t.credits + ' Privé Credits on launch day.', vw + ' ' + k + ' after line');
      ok((await txt('.co-bill-row dt')).includes('Privé ' + t.word + ' · founding membership'), vw + ' ' + k + ' bill label');
      // one-line button label, 44px targets
      const box = await p.locator('[data-co="pay"]').boundingBox();
      ok(box.height >= 44 && box.height <= 64, vw + ' pay button height ' + box.height);
    }
    // choose Plus, pay without a method -> inline error, still on checkout
    await p.locator('[data-tier="plus"]').click();
    await p.locator('[data-co="pay"]').click();
    await p.waitForTimeout(150);
    ok((await txt('[data-co="err"]')) === "Choose how you'd like to pay.", vw + ' error without method');
    ok((await p.locator('[data-co="done"]').count()) === 0, vw + ' no confirmation without method');
    // pick method 3 -> error clears, rail moves to Pay
    await p.locator('[data-method="3"]').click();
    await p.waitForTimeout(120);
    ok((await p.locator('[data-co="err"]').count()) === 0, vw + ' error cleared');
    ok((await railState()) === 'done,done,on', vw + ' rail after method: ' + (await railState()));
    // pay -> processing -> confirmation
    await p.locator('[data-co="pay"]').click();
    await p.waitForTimeout(200);
    ok((await txt('[data-co="pay"]')) === 'Processing…', vw + ' processing label: ' + (await txt('[data-co="pay"]')));
    await p.waitForSelector('[data-co="done"]', { timeout: 4000 });
    await p.waitForTimeout(400);
    ok((await railState()) === 'done,done,done', vw + ' rail when paid: ' + (await railState()));
    ok((await txt('#co-h-done')) === 'Welcome, founding member.', vw + ' confirmation title: ' + (await txt('#co-h-done')));
    ok((await txt('[data-co="tagline"]')) === 'Your 4,000 Privé Credits arrive on launch day.', vw + ' confirmation line: ' + (await txt('[data-co="tagline"]')));
    ok((await txt('[data-co="tagnum"]')) === '4,000', vw + ' tag credits');
    ok((await txt('[data-co="paid"]')) === 'MUR 4,000', vw + ' receipt paid');
    ok((await txt('[data-co="paidchip"]')) === 'Payment received · MUR 4,000', vw + ' paid chip');
    ok((await txt('.co-receipt')).includes('[PAYMENT METHOD 3]'), vw + ' receipt method');
    ok((await p.locator('[data-co="backlink"]').getAttribute('href')) === 'Main.dc.html', vw + ' back link href');
    ok((await p.locator('.co-back').getAttribute('href')) === 'Main.dc.html', vw + ' header back link href');
    ok((await p.evaluate(() => document.documentElement.scrollWidth)) <= vw, vw + ' no horizontal overflow (done)');
    // start over -> checkout again, Plus kept, no method
    await p.locator('.co-restart').click();
    await p.waitForTimeout(200);
    ok((await p.locator('[data-co="pay"]').count()) === 1, vw + ' back on checkout after start over');
    ok(await p.locator('#co-t-plus').isChecked(), vw + ' tier kept after start over');
    ok((await railState()) === 'done,on,todo', vw + ' rail after start over');
    // keyboard: arrow keys move the tier radio group, Enter submits the form
    await p.locator('#co-t-plus').focus();
    await p.keyboard.press('ArrowDown');
    await p.waitForTimeout(120);
    ok(await p.locator('#co-t-black').isChecked(), vw + ' arrow key selects next tier');
    ok((await txt('[data-co="paylabel"]')) === 'Pay MUR 7,000', vw + ' pay label after arrow key');
    await p.locator('#co-m-1').focus();
    await p.keyboard.press('Space');
    await p.keyboard.press('Enter');
    await p.waitForSelector('[data-co="done"]', { timeout: 4000 });
    ok((await txt('[data-co="tagline"]')) === 'Your 7,000 Privé Credits arrive on launch day.', vw + ' keyboard path confirmation');
    await ctx.close();
  }
  // deep link by hash and by nothing else
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 } });
  const p = await ctx.newPage();
  await p.goto(URL + '#starter', { waitUntil: 'networkidle' });
  await p.waitForTimeout(500);
  ok(await p.locator('#co-t-starter').isChecked(), 'hash #starter preselects Starter');
  ok(norm(await p.locator('[data-co="paylabel"]').innerText()) === 'Pay MUR 100', 'hash pay label');
  await ctx.close();
  console.log('console/network errors:', JSON.stringify(errs));
  console.log(fails === 0 && errs.length === 0 ? 'ALL PASS' : 'FAILED: ' + fails + ' checks, ' + errs.length + ' errors');
  await b.close();
  process.exit(fails === 0 && errs.length === 0 ? 0 : 1);
})();
