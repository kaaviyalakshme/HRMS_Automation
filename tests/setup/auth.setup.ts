import { test as setup } from '@fixtures/test';
import { login } from '@pages/login/LoginPage';
import { expectDashboardLoaded } from '@pages/dashboard/DashboardPage';

const AUTH_FILE = 'playwright/.auth/admin.json';

// Logs in once and saves the session so other tests start already logged in.
setup('authenticate as admin', async ({ page }) => {
  await login(page);
  await expectDashboardLoaded(page);
  await page.context().storageState({ path: AUTH_FILE });
});
