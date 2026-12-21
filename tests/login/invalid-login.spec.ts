import { test } from '@fixtures/test';
import { EMPTY_FIELDS_MESSAGE, INVALID_LOGINS } from '@data/login/login';

// Negative login cases: each one must stay on /login and show an error.
export function invalidLoginTests() {
  test('TC_002 Login with valid email and wrong password is refused', async ({ loginPage }) => {
    const { email, password } = INVALID_LOGINS.wrongPassword;
    await loginPage.login(email, password);
    await loginPage.expectLoginError();
  });

  test('TC_003 Login with unregistered email is refused', async ({ loginPage }) => {
    const { email, password } = INVALID_LOGINS.unregisteredEmail;
    await loginPage.login(email, password);
    await loginPage.expectLoginError();
  });

  test('TC_004 Login with empty email and password shows a validation message', async ({
    loginPage,
  }) => {
    const { email, password } = INVALID_LOGINS.emptyFields;
    await loginPage.login(email, password);
    await loginPage.expectLoginError(EMPTY_FIELDS_MESSAGE);
  });
}
