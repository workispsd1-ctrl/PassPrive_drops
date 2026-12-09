import { expect, test } from '@playwright/test';

test('first fold shows the offer and the primary action', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('The app lands soon.');
  const tile = page.locator('#drop');
  await expect(tile).toContainText('Free mocktail');
  await expect(tile.getByRole('button', { name: /Redeem deal/ }).first()).toBeVisible();
});

test('redeem flow: Mauritian number, consent, SMS code, promo code, merchant coupon code', async ({ page }) => {
  await page.goto('/');
  const tile = page.locator('#drop');
  await tile.getByRole('button', { name: /Redeem deal/ }).first().click();
  await expect(tile).toContainText('Your number is your membership');

  await tile.getByRole('button', { name: /Send my code/ }).click();
  await expect(tile).toContainText('Mobile numbers have 8 digits.');
  await expect(tile).toContainText('Tick the box to become an early member');

  await tile.getByLabel('Mobile number').fill('62512345');
  await tile.locator('.dt-check-box').click();
  await expect(tile.getByRole('checkbox')).toBeChecked();
  await tile.getByRole('button', { name: /Send my code/ }).click();
  await expect(tile).toContainText('Mauritius mobiles start with 5.');

  await tile.getByLabel('Mobile number').fill('+230 5251 2345');
  await expect(tile.getByLabel('Mobile number')).toHaveValue('5251 2345');
  await tile.getByRole('button', { name: /Send my code/ }).click();
  await expect(tile).toContainText('Enter the 6-digit code');
  await expect(tile).toContainText('+230 5XXX XX45');

  await tile.getByLabel('6-digit code from the SMS').fill('000000');
  await expect(tile).toContainText("That code doesn't match.");

  await tile.getByLabel('6-digit code from the SMS').fill('482917');
  await expect(tile).toContainText("Here's your mocktail code.");
  await expect(tile.locator('.dt-code[data-code="1"]')).toHaveText('COCO 482 917');

  await tile.getByRole('button', { name: /Show at venue/ }).click();
  await expect(tile.locator('.dt-venue-code')).toContainText('482 917');
  await tile.getByLabel('Coupon code from the staff').fill('launchdeal');
  await tile.getByRole('button', { name: 'Validate my offer' }).click();
  await expect(tile).toContainText("That coupon code isn't right.");
  await tile.getByLabel('Coupon code from the staff').fill('Launchdeal');
  await tile.getByRole('button', { name: 'Validate my offer' }).click();
  await expect(tile).toContainText('Validated at CocoChill. Enjoy.');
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
  await form.getByRole('button', { name: "I'm interested" }).click();
  await expect(form).toContainText('Tell us your business name.');
  await form.getByLabel('Business name').fill('Sample Bistro');
  await form.getByLabel('Your name').fill('Sam Sample');
  await form.getByLabel('Mobile number').fill('52512345');
  await form.getByRole('button', { name: 'Restaurant or café' }).click();
  await form.getByRole('button', { name: "I'm interested" }).click();
  await expect(form).toContainText("You're on our list.");
});

test('tier cards open the checkout, which asks for the member number before paying', async ({ page }) => {
  await page.goto('/');
  await page.locator('#membership').getByRole('link', { name: /Get Plus/ }).click();
  await expect(page).toHaveURL(/\/membership\/checkout#plus$/);
  await expect(page.getByRole('button', { name: /Pay MUR 4,000/ })).toBeVisible();
  await expect(page.getByText('Visa or Mastercard')).toBeVisible();
  await page.getByRole('button', { name: 'Send code' }).click();
  await expect(page.getByText('Enter your 8-digit mobile number, starting with 5.')).toBeVisible();
  await expect(page.locator('.pp-ph')).toHaveCount(0);
});

test('merchant screen: valid, redeemed, already used, not found', async ({ page }) => {
  await page.goto('/merchant/validate');
  const input = page.getByLabel('Enter promo code');
  await input.fill('482917');
  await expect(page.locator('.val-result')).toContainText('Valid');
  await page.getByRole('button', { name: 'Mark as redeemed' }).click();
  await expect(page.locator('.val-result')).toContainText('Validated');
  await page.getByRole('button', { name: /Undo/ }).click();
  await expect(page.locator('.val-result')).toContainText('Valid');
  await input.fill('111111');
  await expect(page.locator('.val-result')).toContainText('Already used');
  await input.fill('123456');
  await expect(page.locator('.val-result')).toContainText('No such code');
});

test('no console errors on the landing page', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});
