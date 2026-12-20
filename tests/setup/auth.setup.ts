import { test as setup } from '@fixtures/test';

const AUTH_FILE = 'playwright/.auth/admin.json';

// Logs in once and saves the session so other tests start already logged in.
setup('authenticate as admin', async ({ page, loginPage, dashboardPage }) => {
  await loginPage.login();
  await dashboardPage.expectLoaded();
  await page.context().storageState({ path: AUTH_FILE });
});
