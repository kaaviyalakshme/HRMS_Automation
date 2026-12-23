import { test } from '@fixtures/test';
import { login, expectLoggedIn } from '@pages/login/loginPage';
import { expectDashboardLoaded } from '@pages/dashboard/dashboardPage';

export function validLoginTests() {
  test('TC_001 Login with valid email and password', async ({ page }) => {
    await login(page);
    await expectLoggedIn(page);
    await expectDashboardLoaded(page);
  });
}
