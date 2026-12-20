import { test, expect } from '@playwright/test';

test('Login and navigate to Add Component page', async ({ page }) => {
  // Already logged in (saved session from auth.setup.ts)
  await page.goto('/');

  //Verify Dashborad
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  // Welcome pop-up may not appear with a saved session
  await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 }).catch(() => {});
  await page.locator('a[href="/payroll/payslips"]', { hasText: /^Compensation$/ }).click();
  await page.getByRole('link', { name: 'Salary Components', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Salary Components' })).toBeVisible();
  // Click Add Component button
  await page.getByRole('button', { name: 'Add Component' }).click();
  await page.locator('input[id="name-*"]').fill('House Rent');
  await page.locator('input[id="code-*"]').fill('HR_001');
  const dialog = page.getByRole('dialog');
  const ComponentTypeDropdown = dialog.locator('select').first();
  await ComponentTypeDropdown.click();
  await page.keyboard.type('De');
  await page.keyboard.press('Enter');
  await page.locator('input[id="sort-order"]').fill('23');
  await page.getByRole('checkbox', { name: 'Taxable' }).uncheck();
  await page.getByRole('checkbox', { name: 'Part of CTC' }).check();
  await page.getByRole('checkbox', { name: 'Part of Gross' }).uncheck();
  await page.getByRole('checkbox', { name: 'Pro-rata (LOP)' }).uncheck();
  await page.getByRole('checkbox', { name: 'EPF Applicable' }).check();
  await page.getByRole('checkbox', { name: 'ESI Applicable' }).check();
  await page.getByRole('checkbox', { name: 'PT Applicable' }).check();
  await page.getByRole('checkbox', { name: 'Is Statutory' }).check();
  await page.getByRole('button', { name: 'Create Component' }).click();
  
});