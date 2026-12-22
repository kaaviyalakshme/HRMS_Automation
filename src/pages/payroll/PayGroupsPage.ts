import { Page, expect } from '@playwright/test';
import { chooseByTyping, expectHeading, input, openMenu } from '../common';

export type PayGroupData = {
  name: string;
  /** Start of the Frequency option, e.g. "Mon" for Monthly. */
  frequency: string;
  cutoffDay: string;
  payDay: string;
  description: string;
  isDefault: boolean;
};

// Payroll → Pay Groups

export async function openPayGroupsPage(page: Page) {
  await openMenu(page, 'Payroll', 'Pay Groups');
  await expectHeading(page, 'Pay Groups');
}

/** Creates the pay group. If one with this name already exists, closes the form so the existing one is used. */
export async function createPayGroup(page: Page, payGroup: PayGroupData) {
  const dialog = page.getByRole('dialog', { name: 'Create Pay Group' });
  await page.getByRole('button', { name: 'New Pay Group' }).click();
  await input(page, 'name-*').fill(payGroup.name);
  await chooseByTyping(
    page,
    page.getByRole('dialog').locator('select').first(),
    payGroup.frequency,
  );
  await input(page, 'cutoff-day').fill(payGroup.cutoffDay);
  await input(page, 'pay-day').fill(payGroup.payDay);
  await input(page, 'description').fill(payGroup.description);
  if (payGroup.isDefault) {
    await page.getByRole('checkbox', { name: 'Set as default pay group' }).check();
  }
  await page.getByRole('button', { name: 'Create Pay Group' }).click();

  // If the name already exists, the app keeps the dialog open.
  let dialogClosed = true;
  try {
    await dialog.waitFor({ state: 'hidden', timeout: 5000 });
  } catch {
    dialogClosed = false;
  }
  if (!dialogClosed) {
    await dialog.getByRole('button', { name: 'Cancel' }).click();
    await expect(dialog).toBeHidden();
  }
}

/** Clicks the pay group in the table to open Pay Group Details. */
export async function openPayGroup(page: Page, name: string) {
  const nameCell = page.getByRole('cell', { name: name, exact: true });
  await page.locator('tbody tr').filter({ has: nameCell }).locator('td').first().click();
  await expectHeading(page, 'Pay Group Details', 2);
}

/** From Pay Group Details: assign one employee by name. */
export async function assignEmployeeToPayGroup(page: Page, employeeName: string) {
  await page.getByRole('button', { name: 'Assign Employees' }).click();
  await expectHeading(page, 'Assign Employees to Pay Group', 2);
  await page.getByPlaceholder(/Search by name, code/).fill(employeeName);
  await page
    .locator('label', { hasText: employeeName })
    .first()
    .locator('input[type="checkbox"]')
    .check();
  await page.getByRole('button', { name: /^Assign \d+ Employee/ }).click();
}
