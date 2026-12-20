import { test, expect } from '@playwright/test';

const username = process.env.ADMIN_USERNAME!;
const password = process.env.ADMIN_PASSWORD!;

// This test checks the login form itself, so start logged out
test.use({ storageState: { cookies: [], origins: [] } });

test('Login with valid email and password', async ({ page }) => {
  await page.goto('/login');

  await page.locator('#email').fill(username);
  await page.locator('#password').fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page).not.toHaveURL(/\/login/);
});
