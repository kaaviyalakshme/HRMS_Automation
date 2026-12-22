import { Page, expect } from '@playwright/test';
import { ADMIN } from '@data/login/login';

// The /login page.

export async function openLoginPage(page: Page) {
  await page.goto('/login');
}

/** Logs in. With no email and password it uses the valid admin login from the .env.<ENV> file. */
export async function login(page: Page, email = ADMIN.email, password = ADMIN.password) {
  await openLoginPage(page);
  await page.locator('#email').fill(email);
  await page.locator('#password').fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
}

export async function expectLoggedIn(page: Page) {
  await expect(page).not.toHaveURL(/\/login/);
}

/** Login was refused: the red error box is shown and the user stays on /login. */
export async function expectLoginError(page: Page, message?: string) {
  const errorBox = page.locator('div.bg-red-50');
  await expect(errorBox).toBeVisible();
  if (message) {
    await expect(errorBox).toContainText(message);
  }
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
}
