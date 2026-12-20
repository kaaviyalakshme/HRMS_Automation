import { test, expect } from '@playwright/test';

test('Login and navigate to New Payroll Run page', async ({ page }) => {
  // Already logged in (saved session from auth.setup.ts)
  await page.goto('/');

  // Verify Dashboard
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  // Welcome pop-up may not appear with a saved session
  await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 }).catch(() => {});
  await page.locator('a[href="/payroll/runs"]', { hasText: /^Payroll$/ }).click();
  await page.getByRole('link', { name: 'Runs', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Payroll Runs' })).toBeVisible();
  await page.getByRole('button', { name: 'New Payroll Run' }).click();

  await page.getByRole('combobox', { name: 'Month *' }).selectOption('January');
  await page.getByRole('combobox', { name: 'Year *' }).selectOption('2027');
  await page.getByRole('combobox', { name: 'Run Type' }).selectOption('Regular (Monthly)');
  await page.getByRole('combobox', { name: 'Attendance Source' }).selectOption('Auto (from attendance records)');
  await page.getByRole('combobox', { name: 'Pay Group' }).selectOption('All employees (no pay group filter)');
  await page.getByRole('button', { name: 'Create Run' }).click();

  // Verify the popup closed and the January run is listed
  await expect(page.getByRole('dialog', { name: 'New Payroll Run' })).toBeHidden();
  await expect(page.locator('tbody tr').filter({ hasText: /January 2027/ }).first()).toBeVisible();

});
