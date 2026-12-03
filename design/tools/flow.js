// Redeem flow on Hero.dc.html at 1440 and 390. usage: node flow.js
const { chromium } = require('playwright');
const path = require('path');
const URL = 'http://localhost:4720/Hero.dc.html';
const OUT = path.join(__dirname, '..', 'shots', '_ref');
(async () => {
  const b = await chromium.launch(); const errs = []; let fails = 0;
  const ok = (c, m) => { if (!c) fails++; console.log((c ? '  ok   ' : '  FAIL ') + m); };
  async function open(w, h, opts) {
    const ctx = await b.newContext(Object.assign({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }, opts || {}));
    const p = await ctx.newPage();
    p.on('console', m => { if (m.type() === 'error') errs.push(w + ' console: ' + m.text().slice(0, 200)); });
    p.on('pageerror', e => errs.push(w + ' pageerror: ' + String(e).slice(0, 200)));
    p.on('response', r => { if (r.status() >= 400) errs.push(w + ' ' + r.status() + ' ' + r.url()); });
    await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(900);
    return p;
  }
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    console.log('== ' + w + ' wide ==');
    const first = w > 600 ? '.dt-go' : '.dt-cta';
    let p = await open(w, h);
    ok(await p.locator('.dt-cta').isVisible() && await p.locator('.dt-go').count() === 1, 'deal state shows the notch pill and the full-width pill');
    const y0 = await p.evaluate(() => scrollY);
    await p.locator(first).click(); await p.waitForSelector('#dt-phone');
    ok((await p.locator('.dt-title').innerText()) === 'Your number is your membership', 'Redeem deal (' + first + ') opens the number step in place');
    // empty form
    await p.getByRole('button', { name: 'Send my code' }).click(); await p.waitForSelector('.dt-err');
    const e1 = await p.locator('.dt-err').allInnerTexts();
    ok(e1.length === 2 && e1[0].includes('8 digits') && e1[1].includes('Tick the box'), 'empty form: ' + JSON.stringify(e1));
    await p.screenshot({ path: path.join(OUT, 'flow-' + w + '-errors.png') });
    // wrong prefix
    await p.locator('#dt-phone').pressSequentially('42512345', { delay: 15 });
    ok((await p.locator('#dt-phone').inputValue()) === '4251 2345', 'number auto-spaces 4+4: ' + await p.locator('#dt-phone').inputValue());
    await p.locator('label.dt-consent .dt-check').click();
    ok(await p.locator('#dt-agree').isChecked(), 'consent ticks');
    await p.getByRole('button', { name: 'Send my code' }).click(); await p.waitForTimeout(150);
    const e2 = await p.locator('.dt-err').allInnerTexts();
    ok(e2.length === 1 && e2[0].includes('start with 5'), 'wrong prefix: ' + JSON.stringify(e2));
    // valid number
    await p.locator('#dt-phone').fill(''); await p.locator('#dt-phone').pressSequentially('52512345', { delay: 15 });
    await p.getByRole('button', { name: 'Send my code' }).click(); await p.waitForSelector('.dt-otp-input');
    ok((await p.locator('.dt-sub').innerText()).includes('+230 5XXX XX45'), 'OTP step, masked number: ' + (await p.locator('.dt-sub').innerText()).replace(/\s+/g, ' '));
    // change number
    await p.getByRole('button', { name: 'Change number' }).click(); await p.waitForSelector('#dt-phone');
    ok((await p.locator('#dt-phone').inputValue()) === '5251 2345', 'Change number returns to the number step with the number kept');
    await p.locator('#dt-phone').fill(''); await p.locator('#dt-phone').pressSequentially('57771188', { delay: 15 });
    await p.getByRole('button', { name: 'Send my code' }).click(); await p.waitForSelector('.dt-otp-input');
    ok((await p.locator('.dt-sub').innerText()).includes('+230 5XXX XX88'), 'new number is used: ' + (await p.locator('.dt-sub').innerText()).replace(/\s+/g, ' '));
    // short code then full code
    await p.getByRole('button', { name: 'Reveal my code' }).click(); await p.waitForSelector('.dt-err');
    ok((await p.locator('.dt-err').innerText()).includes("doesn't match"), 'empty OTP: ' + await p.locator('.dt-err').innerText());
    await p.locator('.dt-otp-input').pressSequentially('482917', { delay: 30 });
    await p.waitForSelector('.dt-code[data-code="1"]', { timeout: 4000 });
    const t0 = Date.now();
    await p.waitForFunction(() => { const g = document.querySelector('.dt-gift'); return g && document.getAnimations().filter((a) => a.effect && g.contains(a.effect.target) && a.effect.getComputedTiming().iterations !== Infinity).every((a) => a.playState === 'finished'); }, null, { timeout: 4000 });
    const dt = Date.now() - t0;
    ok(dt < 1000, 'auto-submit on the 6th digit; unwrap at rest after ' + dt + ' ms');
    ok((await p.locator('.dt-code[data-code="1"]').textContent()).trim() === 'COCO 482 917', 'code reads COCO 482 917');
    ok((await p.locator('.dt-texted').innerText()).includes('XX88'), 'texted line: ' + (await p.locator('.dt-texted').innerText()).trim());
    const tag = await p.locator('.dt-tag').boundingBox(); const gift = await p.locator('.dt-gift').boundingBox(); const code = await p.locator('.dt-code[data-code="1"]').boundingBox();
    ok(tag.x >= gift.x && tag.x + tag.width <= gift.x + gift.width && code.x >= tag.x + 20 && code.x + code.width <= tag.x + tag.width - 8, 'tag inside the gift panel, code inside the tag (tag ' + Math.round(tag.width) + ' wide, code ' + Math.round(code.width) + ')');
    await p.locator('.dt-gift').scrollIntoViewIfNeeded(); await p.screenshot({ path: path.join(OUT, 'flow-' + w + '-code.png') });
    await p.locator('.dt-tag').click();
    ok((await p.locator('.dt-tag-hint').innerText()).toLowerCase().includes('copied'), 'tap to copy says Copied');
    await p.getByRole('button', { name: 'Show at venue' }).click(); await p.waitForSelector('.dt-venue-code');
    ok((await p.locator('.dt-venue-code span').allInnerTexts()).join(' ') === 'COCO 482 917', 'Show at venue: big code');
    await p.screenshot({ path: path.join(OUT, 'flow-' + w + '-venue.png') });
    await p.locator('.dt-close').click(); await p.waitForSelector('.dt-code[data-code="1"]');
    ok(true, 'close returns to the code');
    await p.getByRole('button', { name: 'Show at venue' }).click(); await p.waitForSelector('.dt-venue-code');
    await p.getByRole('button', { name: 'Close', exact: true }).last().click(); await p.waitForSelector('.dt-code[data-code="1"]');
    ok(true, 'the Close button returns to the code too');
    await p.getByRole('button', { name: 'Start over' }).click(); await p.waitForSelector('.dt-go');
    ok(await p.locator('.dt-cta').isVisible(), 'Start over returns to the deal');
    ok(await p.evaluate(() => document.documentElement.scrollWidth) <= w, 'no horizontal overflow');
    await p.context().close();
    // reduced motion
    p = await open(w, h, { reducedMotion: 'reduce' });
    await p.locator(first).click(); await p.locator('#dt-phone').pressSequentially('52512345', { delay: 10 }); await p.locator('label.dt-consent .dt-check').click();
    await p.getByRole('button', { name: 'Send my code' }).click(); await p.locator('.dt-otp-input').pressSequentially('123456', { delay: 10 });
    await p.waitForSelector('.dt-code[data-code="1"]'); await p.waitForTimeout(60);
    const rm = await p.evaluate(() => ({ cover: getComputedStyle(document.querySelector('.dt-wrapc')).display, op: getComputedStyle(document.querySelector('.dt-code .dt-ch')).opacity, tw: getComputedStyle(document.querySelector('.hero-bulb')).animationName }));
    ok(rm.cover === 'none' && rm.op === '1' && rm.tw === 'none', 'reduced motion: no cover, code visible at once, garland still: ' + JSON.stringify(rm));
    await p.context().close();
  }
  console.log('errors: ' + JSON.stringify(errs)); console.log(fails ? 'FAILS: ' + fails : 'ALL PASS');
  await b.close();
})();
