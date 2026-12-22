import { Page, expect } from '@playwright/test';

// The home page shown after login.

/** Opens the Dashboard (already logged in), waits for it and closes the welcome pop-up. */
export async function openDashboard(page: Page) {
  await page.goto('/');
  await expectDashboardLoaded(page);
  await closeWelcomePopup(page);
}

export async function expectDashboardLoaded(page: Page, timeout = 10_000) {
  const title = page.locator('header').getByText('Dashboard', { exact: true });
  await expect(title).toBeVisible({ timeout: timeout });
}

/** The welcome pop-up may not appear (e.g. with a saved session), so this never fails. */
export async function closeWelcomePopup(page: Page) {
  try {
    await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 });
  } catch {
    // No pop-up – nothing to close.
  }
}
