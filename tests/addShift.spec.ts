import { test, expect } from '@playwright/test';

test('Login and navigate to Add Shift page', async ({ page }) => {
  // Already logged in (saved session from auth.setup.ts)
  await page.goto('/');

  //Verify Dashborad
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  // Welcome pop-up may not appear with a saved session
  await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 }).catch(() => {});
  
  await page.getByRole('link', { name: 'Attendance Expand Attendance', exact: true }).click();
  await page.getByRole('link', { name: 'Shifts', exact: true }).click();
  await expect(page).toHaveURL(/\/attendance\/shifts/);
  // Click Create Shift button
  await page.getByRole('button', { name: 'Create Shift' }).click();

  //Add Shift
  await page.getByLabel('Shift Name').fill('Day Shift');
  await page.getByLabel('Code').fill('MS-002');
  await page.getByLabel('Start Time').fill('09:00');
  await page.getByLabel('End Time').fill('18:00');
  await page.getByLabel('Break (min)').fill('60');
  await page.getByLabel('Grace (min)').fill('15');
  await page.getByLabel('Description (optional)').fill('General day shift');
  await page.getByRole('button', { name: 'Use Tenant Default' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Create Shift' }).click();


});
