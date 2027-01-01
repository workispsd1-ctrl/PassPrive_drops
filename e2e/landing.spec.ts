import { expect, test } from '@playwright/test';

// The How it works popup opens by itself on a first visit; every test but the popup's own starts as a returning visitor.
test.beforeEach(async ({ page }, info) => {
  if (!info.title.startsWith('How it works popup')) {
    await page.addInitScript(() => localStorage.setItem('pp-drops-how-seen', '1'));
  }
});

test('How it works opens from its button, walks through three cards and closes', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('dialog.hiw[open]')).toHaveCount(0);
  // "See how it works" on the deal card.
  await page.getByRole('button', { name: /how it works/i }).first().click();
  const pop = page.locator('dialog.hiw[open]');
  await expect(pop).toBeVisible();
  await expect(pop).toContainText('Claim it on your phone');
  await expect(pop).toContainText('Ask the merchant for the PIN');
  await expect(pop).toContainText('Before you pay, the merchant gives you a 4-digit PIN.');
  await expect(pop).toContainText('One deal a day');
  await expect(pop.getByRole('button', { name: /Redeem deal/ })).toBeVisible();
  await pop.getByRole('button', { name: 'Close' }).click();
  await expect(pop).toHaveCount(0);
});

test('first fold shows the offer and the primary action', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText("Mauritius's #1 savings app.");
  const tile = page.locator('#drop');
  await expect(tile).toContainText('Free treat');
  // The primary action is the floating number box, not a button on the card.
  await expect(page.getByRole('button', { name: /Redeem free/ })).toBeVisible();
});

test('number box: checks the number, then opens the phone step with it filled in', async ({ page, isMobile }) => {
  await page.goto('/');
  const box = page.locator('form.nbx');
  await box.getByRole('button', { name: /Redeem free/ }).click();
  await expect(box).toContainText('Enter an 8-digit Mauritius mobile number starting with 5.');
  await box.getByLabel('Mobile number').fill('52512345');
  await expect(box.getByLabel('Mobile number')).toHaveValue('5251 2345');
  await box.getByRole('button', { name: /Redeem free/ }).click();
  const flow = isMobile ? page.getByRole('dialog', { name: /^Redeem / }) : page.locator('#drop');
  await expect(flow).toContainText('Your number is your membership');
  await expect(flow.getByLabel('Mobile number')).toHaveValue('5251 2345');
  await expect(flow.getByRole('checkbox')).toBeFocused();
});

test('redeem flow: Mauritian number, consent, SMS code, then the merchant PIN', async ({ page, isMobile }) => {
  await page.goto('/');
  const tile = page.locator('#drop');
  await page.locator('form.nbx').getByLabel('Mobile number').fill('52512345');
  await page.getByRole('button', { name: /Redeem free/ }).click();
  // Phones take the number, SMS and details steps in a full-screen sheet; larger screens stay in the tile.
  const flow = isMobile ? page.getByRole('dialog', { name: /^Redeem / }) : tile;
  await expect(flow).toContainText('Your number is your membership');

  await flow.getByLabel('Mobile number').fill('');
  await flow.getByRole('button', { name: /Send my code/ }).click();
  await expect(flow).toContainText('Mobile numbers have 8 digits.');
  await expect(flow).toContainText('Tick the box to become an early member');

  await flow.getByLabel('Mobile number').fill('62512345');
  await flow.locator('.dt-check-box').click();
  await expect(flow.getByRole('checkbox')).toBeChecked();
  await flow.getByRole('button', { name: /Send my code/ }).click();
  await expect(flow).toContainText('Mauritius mobiles start with 5.');

  // A fresh number each run: the mock remembers today's redemptions, like the real one-deal-a-day rule.
  const mid = String(Math.floor(Math.random() * 100000)).padStart(5, '0');
  const num = `5${mid}45`;
  await flow.getByLabel('Mobile number').fill(`+230 ${num.slice(0, 4)} ${num.slice(4)}`);
  await expect(flow.getByLabel('Mobile number')).toHaveValue(`${num.slice(0, 4)} ${num.slice(4)}`);
  await flow.getByRole('button', { name: /Send my code/ }).click();
  await expect(flow).toContainText('Enter the 6-digit code');
  await expect(flow).toContainText('+230 5XXX XX45');

  await flow.getByLabel('6-digit code from the SMS').fill('000000');
  await expect(flow).toContainText("That code doesn't match.");

  await flow.getByLabel('6-digit code from the SMS').fill('482917');
  await expect(tile).toContainText("You're verified.");
  await expect(tile).toContainText('PIN from the merchant');
  await expect(tile.getByRole('button', { name: /Show at venue/ })).toHaveCount(0);
  await tile.getByLabel('PIN from the merchant').fill('9999');
  await tile.getByRole('button', { name: 'Validate my offer' }).click();
  await expect(tile).toContainText("That PIN isn't right.");
  await tile.getByLabel('PIN from the merchant').fill('1234');
  await tile.getByRole('button', { name: 'Validate my offer' }).click();
  await expect(tile).toContainText('Enjoy.');
});

test('FAQ opens one answer at a time', async ({ page }) => {
  await page.goto('/');
  const faq = page.locator('#faq');
  await expect(faq).toContainText("Mauritius' everyday savings app");
  await faq.getByRole('button', { name: 'What is a Privé Drop?' }).click();
  await expect(faq).toContainText('released to early members');
  await expect(faq).not.toContainText("Mauritius' everyday savings app");
});

test('merchant interest form validates and confirms', async ({ page }) => {
  await page.goto('/');
  const form = page.locator('#merchants');
  // Phones open the form from a short teaser first.
  const teaser = form.locator('.mer-teaser');
  if (await teaser.isVisible()) await teaser.getByRole('button', { name: "I'm interested" }).click();
  await form.getByRole('button', { name: "I'm interested" }).click();
  await expect(form).toContainText('Tell us your business name.');
  await form.getByLabel('Business name').fill('Sample Bistro');
  await form.getByLabel('Your name').fill('Sam Sample');
  await form.getByLabel('Mobile number').fill('52512345');
  await form.getByRole('button', { name: 'Restaurant or café' }).click();
  await form.getByRole('button', { name: "I'm interested" }).click();
  await expect(form).toContainText("You're on our list.");
});

test('the checkout asks for the member number before paying', async ({ page }) => {
  await page.goto('/membership/checkout#plus');
  await expect(page.getByRole('button', { name: /Pay MUR 4,000/ })).toBeVisible();
  await expect(page.getByText('Visa or Mastercard')).toBeVisible();
  await page.getByRole('button', { name: 'Send code' }).click();
  await expect(page.getByText('Enter your 8-digit mobile number, starting with 5.')).toBeVisible();
  await expect(page.locator('.pp-ph')).toHaveCount(0);
});

test('old merchant screen points staff to the partner dashboard', async ({ page }) => {
  await page.goto('/merchant/validate');
  await expect(page.getByRole('heading', { name: 'Validate codes in your dashboard' })).toBeVisible();
  const res = await page.request.post('/api/merchant/codes/redeem', { data: { digits: '482917' } });
  expect(res.status()).toBe(404);
});

test('no console errors on the landing page', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});
