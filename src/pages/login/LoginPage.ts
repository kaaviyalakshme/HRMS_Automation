import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';
import { ADMIN } from '@data/login/login';

/** /login */
export class LoginPage extends BasePage {
  readonly emailInput = this.page.locator('#email');
  readonly passwordInput = this.page.locator('#password');
  readonly signInButton = this.page.getByRole('button', { name: 'Sign In' });
  /** Red box above the form, e.g. "Please enter both email and password." */
  readonly errorMessage = this.page.locator('div.bg-red-50');

  async open() {
    await this.page.goto('/login');
  }

  /** Logs in. With no arguments it uses the valid admin login from the .env.<ENV> file. */
  async login(email = ADMIN.email, password = ADMIN.password) {
    await this.open();
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async expectLoggedIn() {
    await expect(this.page).not.toHaveURL(/\/login/);
  }

  /** Login was refused: an error is shown and the user stays on /login. */
  async expectLoginError(message?: string | RegExp) {
    await expect(this.errorMessage).toBeVisible();
    if (message) {
      await expect(this.errorMessage).toContainText(message);
    }
    await expect(this.page).toHaveURL(/\/login/);
    await expect(this.signInButton).toBeVisible();
  }
}
