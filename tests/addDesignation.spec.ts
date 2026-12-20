import { test, expect } from '@playwright/test';
test('Login and navigate to Add Designation page', async ({ page }) => {
  // Already logged in (saved session from auth.setup.ts)
  await page.goto('/');

  //Verify Dashborad
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  // Welcome pop-up may not appear with a saved session
  await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 }).catch(() => {});
  await page.locator('a[href="/employees"]', { hasText: /^Employees$/ }).click();
  await page.getByRole('link', { name: 'Designations', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Designations' })).toBeVisible();
  // Click Add Designation button
  await page.getByRole('button', { name: 'Add Designation' }).click();
  await page.locator('input[id="name-*"]').fill('Full Stack Developer');
  await page.locator('input[id="code-*"]').fill('FS_DEV');
  await page.locator('input[id="grade"]').fill('L4');
  await page.locator('input[id="level"]').fill('4');
  await page.locator('input[id="description"]').fill('Front End Developer is responsible for developing software');
  await page.getByRole('button', { name: 'Create Designation' }).click();
  
  
});
