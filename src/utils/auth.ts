import { Page, expect } from '@playwright/test';

/** Logs in as the admin user from the .env.<ENV> file. */
export async function login(
  page: Page,
  username = process.env.ADMIN_USERNAME!,
  password = process.env.ADMIN_PASSWORD!,
) {
  await page.goto('/login');
  await page.locator('#email').fill(username);
  await page.locator('#password').fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  
}
