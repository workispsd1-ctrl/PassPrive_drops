// Merchant interest form: empty submit shows errors, a valid submit shows the success state, "Send another" resets.
const { chromium } = require('playwright');
const out = process.argv[2] || '/tmp';
(async () => {
  const b = await chromium.launch();
  for (const [w, h, tag] of [[1440, 1100, 'desk'], [390, 844, 'mob']]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = [];
    p.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
    await p.goto('http://localhost:4720/Merchants.dc.html', { waitUntil: 'networkidle' });
    await p.waitForTimeout(900);
    const size = await p.evaluate(() => ({ h: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth }));
    await p.screenshot({ path: `${out}/mer-${tag}.png`, fullPage: true });
    await p.click('button[type=submit]');
    await p.waitForTimeout(250);
    const e1 = await p.$$eval('.mer-err', (els) => els.map((e) => e.textContent.trim()));
    await p.fill('#mer-biz', 'Sample Bistro');
    await p.fill('#mer-name', 'Sam Sample');
    await p.fill('#mer-phone', '62512345');
    await p.click('button[type=submit]');
    await p.waitForTimeout(250);
    const e2 = await p.$$eval('.mer-err', (els) => els.map((e) => e.textContent.trim()));
    await p.fill('#mer-phone', '+230 5251 2345');
    const ph = await p.inputValue('#mer-phone');
    await p.click('.mer-type >> nth=0');
    const pressed = await p.getAttribute('.mer-type >> nth=0', 'aria-pressed');
    if (tag === 'desk') await p.screenshot({ path: `${out}/mer-${tag}-filled.png`, fullPage: true });
    await p.click('button[type=submit]');
    await p.waitForTimeout(900);
    const done = await p.$eval('.mer-done', (e) => e.innerText.replace(/\n+/g, ' | ')).catch(() => 'NO SUCCESS STATE');
    await p.screenshot({ path: `${out}/mer-${tag}-done.png`, fullPage: true });
    await p.click('.mer-again');
    await p.waitForTimeout(250);
    const back = await p.$('#mer-biz') !== null;
    console.log(JSON.stringify({ tag, size, emptyErrors: e1, wrongPrefix: e2, phoneFormatted: ph, pressed, done, formBack: back, errs }));
    await p.close();
  }
  await b.close();
})();
