import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';

export type PayGroupData = {
  name: string;
  /** Start of the Frequency option, e.g. "Mon" for Monthly. */
  frequency: string;
  cutoffDay: string;
  payDay: string;
  description: string;
  isDefault: boolean;
};

/** Payroll → Pay Groups */
export class PayGroupsPage extends BasePage {
  readonly createDialog = this.page.getByRole('dialog', { name: 'Create Pay Group' });

  async openFromMenu() {
    await this.openMenu('Payroll', 'Pay Groups');
    await this.expectHeading('Pay Groups');
  }

  /** Creates the pay group. If one with this name already exists, closes the form so the existing one is used. */
  async create(payGroup: PayGroupData) {
    await this.page.getByRole('button', { name: 'New Pay Group' }).click();
    await this.input('name-*').fill(payGroup.name);
    await this.chooseByTyping(
      this.page.getByRole('dialog').locator('select').first(),
      payGroup.frequency,
    );
    await this.input('cutoff-day').fill(payGroup.cutoffDay);
    await this.input('pay-day').fill(payGroup.payDay);
    await this.input('description').fill(payGroup.description);
    if (payGroup.isDefault) {
      await this.page.getByRole('checkbox', { name: 'Set as default pay group' }).check();
    }
    await this.page.getByRole('button', { name: 'Create Pay Group' }).click();

    // If the name already exists, the app keeps the dialog open.
    const closed = await this.createDialog.waitFor({ state: 'hidden', timeout: 5000 }).then(
      () => true,
      () => false,
    );
    if (!closed) {
      await this.createDialog.getByRole('button', { name: 'Cancel' }).click();
      await expect(this.createDialog).toBeHidden();
    }
  }

  /** Clicks the pay group in the table to open Pay Group Details. */
  async openPayGroup(name: string) {
    await this.page
      .locator('tbody tr')
      .filter({ has: this.page.getByRole('cell', { name, exact: true }) })
      .locator('td')
      .first()
      .click();
    await this.expectHeading('Pay Group Details', 2);
  }

  /** From Pay Group Details: assign one employee by name. */
  async assignEmployee(employeeName: string) {
    await this.page.getByRole('button', { name: 'Assign Employees' }).click();
    await this.expectHeading('Assign Employees to Pay Group', 2);
    await this.page.getByPlaceholder(/Search by name, code/).fill(employeeName);
    await this.page
      .locator('label', { hasText: employeeName })
      .first()
      .locator('input[type="checkbox"]')
      .check();
    await this.page.getByRole('button', { name: /^Assign \d+ Employee/ }).click();
  }
}
