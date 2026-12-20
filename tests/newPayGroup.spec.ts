import { test, expect } from '@playwright/test';

test('Login and navigate to New Pay Group page', async ({ page }) => {
  // Already logged in (saved session from auth.setup.ts)
  await page.goto('/');

  //Verify Dashborad
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  // Welcome pop-up may not appear with a saved session
  await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 }).catch(() => {});
  await page.locator('a[href="/payroll/runs"]', { hasText: /^Payroll$/ }).click();
  await page.getByRole('link', { name: 'Pay Groups', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Pay Groups' })).toBeVisible();
  await page.getByRole('button', { name: 'New Pay Group' }).click();

  await page.locator('input[id="name-*"]').fill('Monthly Pay Group');
  const dialog = page.getByRole('dialog');
  const FrequencyDropdown = dialog.locator('select').first();
  await FrequencyDropdown.click();
  await page.keyboard.type('Mon');
  await page.keyboard.press('Enter');
  await page.locator('input[id="cutoff-day"]').fill('25');
  await page.locator('input[id="pay-day"]').fill('1');   
  await page.locator('input[id="description"]').fill('Two cycles per month');
  await page.getByRole('checkbox', { name: 'Set as default pay group' }).check();
  await page.getByRole('button', { name: 'Create Pay Group' }).click();

  // If a pay group with this name already exists, the app keeps the dialog open.
  // Close it so the existing group can be used.
  const createDialog = page.getByRole('dialog', { name: 'Create Pay Group' });
  const closed = await createDialog.waitFor({ state: 'hidden', timeout: 5000 }).then(() => true, () => false);
  if (!closed) {
    await createDialog.getByRole('button', { name: 'Cancel' }).click();
    await expect(createDialog).toBeHidden();
  }

const payGroupName = 'Monthly Pay Group';
  await page.locator('tbody tr')
    .filter({ has: page.getByRole('cell', { name: payGroupName, exact: true }) })
    .locator('td').first()
    .click();
    await expect(page.getByRole('heading', { level: 2, name: 'Pay Group Details' })).toBeVisible();
    await page.getByRole('button', { name: 'Assign Employees' }).click();
    await expect(page.getByRole('heading', { level: 2, name: 'Assign Employees to Pay Group' })).toBeVisible();
    await page.getByPlaceholder(/Search by name, code/).fill('Kishore K');
    await page.locator('label', { hasText: 'Kishore K' }).first().locator('input[type="checkbox"]').check();
    await page.getByRole('button', { name: /^Assign \d+ Employee/ }).click();

});
  

  
