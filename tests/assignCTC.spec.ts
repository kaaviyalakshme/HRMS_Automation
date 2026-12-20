import { test, expect } from '@playwright/test';

test('Login and navigate to Assign CTC page', async ({ page }) => {
  // Already logged in (saved session from auth.setup.ts)
  await page.goto('/');

  //Verify Dashborad
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  // Welcome pop-up may not appear with a saved session
  await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 }).catch(() => {});
  await page.locator('a[href="/employees"]', { hasText: /^Employees$/ }).click();
  await page.getByRole('link', { name: 'All Employees', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Employees' })).toBeVisible();

  // Search and click one employee
  const employeeName = 'Kishore K';
  //await page.getByPlaceholder('Search by name, email, or code...').fill(employeeName);
  await page.locator('tbody tr', { hasText: employeeName }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: employeeName })).toBeVisible();

  // Open Salary tab
  await page.getByRole('button', { name: 'Salary', exact: true }).click();
  // "Assign CTC" for a new employee, "Revise CTC" once a CTC already exists
  await page.getByRole('button', { name: /^(Assign|Revise) CTC$/ }).click();

  //Assign CTC
  await page.locator('input[type="number"]').fill('600000');
  await page.locator('select').first().click();
  await page.keyboard.type('General CTC Template');
  await page.keyboard.press('Enter');
  await page.locator('input[type="date"]').fill('2026-11-17');
  await page.locator('select').last().click();
  await page.keyboard.type('In');
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Assign' , exact: true }).click();
});
