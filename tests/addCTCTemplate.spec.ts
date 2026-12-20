import { test, expect } from '@playwright/test';

test('Login and navigate to Add CTC Template page', async ({ page }) => {
  // Already logged in (saved session from auth.setup.ts)
  await page.goto('/');

  //Verify Dashborad
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  // Welcome pop-up may not appear with a saved session
  await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 }).catch(() => {});
  await page.locator('a[href="/payroll/payslips"]', { hasText: /^Compensation$/ }).click();
  await page.getByRole('link', { name: 'CTC Templates', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'CTC Templates' })).toBeVisible();
  // Click Add Template button
  await page.getByRole('button', { name: 'Add Template' }).click();
  await page.locator('input[id="template-name-*"]').fill('General CTC Template');
  await page.locator('input[id="description"]').fill('Default CTC breakdown');
  await page.locator('input[id="min-ctc"]').fill('500000');
  await page.locator('input[id="max-ctc"]').fill('1000000');
  await page.getByRole('checkbox', { name: 'Set as default template' }).check();
  const dialog = page.getByRole('dialog');

// Component 1
await dialog.locator('select').nth(-2).selectOption({ label: 'tax (LOP) — deduction' });
await dialog.locator('select').last().selectOption({ label: '% of Basic' });
await dialog.getByPlaceholder('%', { exact: true }).fill('10');
await dialog.getByRole('button', { name: 'Add', exact: true }).click();
// Component 2
await dialog.locator('select').nth(-2).selectOption({ label: 'Travel Allowance (TA) — earning' });
await dialog.locator('select').last().selectOption({ label: '% of Basic + Spl Allowance' });
await dialog.getByPlaceholder('%', { exact: true }).fill('20');
await dialog.getByRole('button', { name: 'Add', exact: true }).click();
// Component 3
await dialog.locator('select').nth(-2).selectOption({ label: 'Gratuity Provision (GRATUITY) — employer_contribution' });
await dialog.locator('select').last().selectOption({ label: '% of Gross' });
await dialog.getByPlaceholder('%', { exact: true }).fill('30');
await dialog.getByRole('button', { name: 'Add', exact: true }).click();

await page.getByRole('button', { name: 'Create Template' }).click();

});