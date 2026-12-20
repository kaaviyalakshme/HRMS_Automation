
import { test, expect } from '@playwright/test';

test('Login and navigate to Add Department page', async ({ page }) => {
  // Already logged in (saved session from auth.setup.ts)
  await page.goto('/');

  //Verify Dashborad
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  // Welcome pop-up may not appear with a saved session
  await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 }).catch(() => {});
  await page.locator('a[href="/employees"]', { hasText: /^Employees$/ }).click();
  await page.getByRole('link', { name: 'Departments', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Departments' })).toBeVisible();
  await page.getByRole('button', { name: 'Add Department' }).click();

  //Add Department
  await page.locator('input[id="department-name-*"]').fill('IT');
  await page.locator('input[id="department-code-*"]').fill('IT-001');
  const locationDropdown = page.locator('select[id="location"]');
  await locationDropdown.click();
  await page.keyboard.type('Sa');        
  await page.keyboard.press('Enter');
  await page.locator('input[id="description"]').fill('Developing software');
  await page.getByRole('button', { name: 'Create Department' }).click();
  
  

}); 