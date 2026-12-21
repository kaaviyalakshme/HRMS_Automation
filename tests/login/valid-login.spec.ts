import { test } from '@fixtures/test';

export function validLoginTests() {
  test('TC_001 Login with valid email and password', async ({ loginPage, dashboardPage }) => {
    await loginPage.login();
    await loginPage.expectLoggedIn();
    await dashboardPage.expectLoaded();
  });
}
