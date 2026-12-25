import { Page, expect } from '@playwright/test';
import { expectHeading } from '../common';

export type LwfRateData = {
  /** As in the dropdown, e.g. "KA - Karnataka" */
  state: string;
  /** Name shown in the rates table, e.g. "Karnataka" */
  stateName: string;
  /** e.g. "2026-2027" */
  financialYear: string;
  employeeAmount: string;
  employerAmount: string;
  /** "Monthly", "Half-yearly" or "Annual" */
  frequency: string;
  /** e.g. "12" for December, "6,12" for June and December */
  deductionMonths: string;
  /** e.g. "31 Dec" */
  statutoryDeductionDates: string;
  /** e.g. "15 Jan" */
  submissionDueDates: string;
};

// Statutory → LWF Rates

export async function openLwfRatesPage(page: Page) {
  // The menu has two links called "Statutory", so open the page directly
  await page.goto('/payroll/lwf-rates');
  await expectHeading(page, 'Labour Welfare Fund (LWF)');
}

/** New LWF Rate → state, financial year, amounts, frequency, months and dates → Create Rate. */
export async function createLwfRate(page: Page, rate: LwfRateData) {
  const dialog = page.getByRole('dialog', { name: 'New LWF Rate' });
  await page.getByRole('button', { name: 'New LWF Rate' }).click();
  await expect(dialog).toBeVisible();

  // Required dropdowns: their labels are not linked to them, so use their position / name
  await dialog.locator('select').nth(0).selectOption({ label: rate.state });
  await dialog.locator('select').nth(1).selectOption(rate.financialYear);
  await dialog.getByRole('spinbutton', { name: 'Employee Amount (₹)' }).fill(rate.employeeAmount);
  await dialog.getByRole('spinbutton', { name: 'Employer Amount (₹)' }).fill(rate.employerAmount);
  await dialog.getByRole('combobox', { name: 'Frequency' }).selectOption({ label: rate.frequency });

  await dialog.getByPlaceholder('e.g., 6,12 for June and December').fill(rate.deductionMonths);
  await dialog.getByPlaceholder('e.g. 30 Jun, 31 Dec').fill(rate.statutoryDeductionDates);
  await dialog.getByPlaceholder('e.g. 15 Jul, 15 Jan').fill(rate.submissionDueDates);

  // Create and wait for the app's answer. If the app refuses, the test shows why.
  // (The app answers "An unexpected error occurred" when that state already has a rate for that year.)
  const saved = page.waitForResponse(
    (response) => response.request().method() === 'POST' && response.url().includes('lwf-rates'),
  );
  await dialog.getByRole('button', { name: 'Create Rate' }).click();
  const response = await saved;
  if (!response.ok()) {
    throw new Error('LWF rate refused: ' + (await response.text()));
  }
  await expect(page.getByText('LWF rate created')).toBeVisible();
  await expect(dialog).toBeHidden();
}

/** Shows only the rates of one state and financial year (the filters at the top of the page). */
export async function filterLwfRates(page: Page, state: string, financialYear: string) {
  // the State and Financial Year filters are the first two dropdowns on the page
  await page.locator('select').nth(0).selectOption({ label: state });
  await page.locator('select').nth(1).selectOption(financialYear);
}

/** The rate's row in the table, found by the state's name, e.g. "Karnataka". */
export function lwfRateRow(page: Page, stateName: string) {
  return page.locator('tbody tr', { hasText: stateName });
}

/** Deletes a rate (the bin icon on its row, then Delete in the confirm box). */
export async function deleteLwfRate(page: Page, stateName: string) {
  const row = lwfRateRow(page, stateName);
  await row.getByRole('button', { name: 'Delete' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(page.getByText('LWF rate deleted')).toBeVisible();
  await expect(row).toHaveCount(0);
}
