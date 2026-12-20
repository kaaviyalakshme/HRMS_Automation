import { test, expect } from '@playwright/test';

test('Login and navigate to Assign Shift page', async ({ page }) => {
  // Already logged in (saved session from auth.setup.ts)
  await page.goto('/');

  //Verify Dashborad
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  // Welcome pop-up may not appear with a saved session
  await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 }).catch(() => {});

  await page.getByRole('link', { name: 'Attendance Expand Attendance', exact: true }).click();
  await page.getByRole('link', { name: 'Shifts', exact: true }).click();
  await expect(page).toHaveURL(/\/attendance\/shifts/);

  // Click the shift to open Shift Details
  await page.locator('tbody tr', { hasText: 'Day Shift' }).getByText('Day Shift').click();
  await page.getByRole('button', { name: 'Assign Employees' }).click();

  //Assign Shift
  await page.locator('input[type="date"]').fill('2026-12-08');
  await page.getByPlaceholder('Search employees...').fill('emp-0002');
  // Two "Kaaviya K" exist (EMP-0002, EMP-0007) — select by employee ID
  await page.getByRole('checkbox', { name: /EMP-0002/ }).check();
  // Button label includes the count, e.g. "Assign 1 Employee(s)"
  const dialog = page.getByRole('dialog', { name: /Assign Employees/ });
  await dialog.getByRole('button', { name: /^Assign \d+ Employee/ }).click();

  // Dialog closes once the assignment is saved
  await expect(dialog).toBeHidden();

});
