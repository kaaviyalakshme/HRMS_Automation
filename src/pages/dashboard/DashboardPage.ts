import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';

/** The home page shown after login. */
export class DashboardPage extends BasePage {
  readonly title = this.page.locator('header').getByText('Dashboard', { exact: true });

  /** Opens the Dashboard (already logged in), waits for it and closes the welcome pop-up. */
  async open() {
    await this.page.goto('/');
    await this.expectLoaded();
    await this.closeWelcomePopup();
  }

  async expectLoaded(timeout?: number) {
    await expect(this.title).toBeVisible({ timeout });
  }

  /** The welcome pop-up may not appear (e.g. with a saved session), so this never fails. */
  async closeWelcomePopup() {
    await this.page
      .getByRole('button', { name: 'Close' })
      .click({ timeout: 5000 })
      .catch(() => {});
  }
}
