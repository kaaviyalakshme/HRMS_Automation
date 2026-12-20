import { test as setup, expect } from '@playwright/test';
import { login } from '@utils/auth';

export const AUTH_FILE = 'playwright/.auth/admin.json';

// Logs in once and saves the session so other tests start already logged in.
setup('authenticate as admin', async ({ page }) => {
  await login(page);
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  await page.context().storageState({ path: AUTH_FILE });
});
