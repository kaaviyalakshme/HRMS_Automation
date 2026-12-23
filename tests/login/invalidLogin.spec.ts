import { test } from '@fixtures/test';
import { login, expectLoginError } from '@pages/login/loginPage';
import { EMPTY_FIELDS_MESSAGE, INVALID_LOGINS } from '@data/login/login';

// Negative login cases: each one must stay on /login and show an error.
export function invalidLoginTests() {
  test('TC_002 Login with valid email and wrong password is refused', async ({ page }) => {
    await login(page, INVALID_LOGINS.wrongPassword.email, INVALID_LOGINS.wrongPassword.password);
    await expectLoginError(page);
  });

  test('TC_003 Login with unregistered email is refused', async ({ page }) => {
    await login(
      page,
      INVALID_LOGINS.unregisteredEmail.email,
      INVALID_LOGINS.unregisteredEmail.password,
    );
    await expectLoginError(page);
  });

  test('TC_004 Login with empty email and password shows a validation message', async ({
    page,
  }) => {
    await login(page, INVALID_LOGINS.emptyFields.email, INVALID_LOGINS.emptyFields.password);
    await expectLoginError(page, EMPTY_FIELDS_MESSAGE);
  });
}
