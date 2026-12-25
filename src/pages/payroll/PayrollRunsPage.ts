import { Page, expect } from '@playwright/test';
import { expectHeading, openMenu } from '../common';

export type PayrollRunData = {
  month: string;
  year: string;
  runType: string;
  attendanceSource: string;
  payGroup: string;
};

// Payroll → Runs (the list of payroll runs)

/** Goes straight to the list of payroll runs. */
export async function goToPayrollRuns(page: Page) {
  await page.goto('/payroll/runs');
}

/** Opens the list of payroll runs from the left menu. */
export async function openPayrollRunsPage(page: Page) {
  await openMenu(page, 'Payroll', 'Runs');
  await expectHeading(page, 'Payroll Runs');
}

export async function createPayrollRun(page: Page, run: PayrollRunData) {
  await page.getByRole('button', { name: 'New Payroll Run' }).click();
  await page.getByRole('combobox', { name: 'Month *' }).selectOption(run.month);
  await page.getByRole('combobox', { name: 'Year *' }).selectOption(run.year);
  await page.getByRole('combobox', { name: 'Run Type' }).selectOption(run.runType);
  await page
    .getByRole('combobox', { name: 'Attendance Source' })
    .selectOption(run.attendanceSource);
  await page.getByRole('combobox', { name: 'Pay Group' }).selectOption(run.payGroup);

  // If runs already exist for this month, the app asks which run this one replaces.
  // "Replacement" is ticked by default; pick the first run in the "Run being replaced" list.
  const runBeingReplaced = page.getByRole('combobox', { name: 'Run being replaced' });
  try {
    // the app checks for existing runs after the month/year is picked, so give it a moment
    await runBeingReplaced.waitFor({ timeout: 3000 });
    const firstRun = await runBeingReplaced
      .locator('option:not([value=""])')
      .first()
      .getAttribute('value');
    await runBeingReplaced.selectOption(firstRun || '');
  } catch {
    // No runs yet for this month - nothing to choose.
  }

  await page.getByRole('button', { name: 'Create Run' }).click();
}

/** Is there already a regular Draft run for this period (e.g. "January 2027")? */
export async function hasDraftRun(page: Page, period: string) {
  const rows = page.locator('tbody tr');
  await expect(rows.first()).toBeVisible();
  const draftCell = page.getByRole('cell', { name: 'Draft', exact: true });
  const draftRows = rows.filter({ hasText: period }).filter({ has: draftCell });
  return (await draftRows.count()) > 0;
}

/** The New Payroll Run pop-up closed and a run for this period (e.g. "January 2027") is listed. */
export async function expectPayrollRunCreated(page: Page, period: string) {
  await expect(page.getByRole('dialog', { name: 'New Payroll Run' })).toBeHidden();
  await expect(page.locator('tbody tr').filter({ hasText: period }).first()).toBeVisible();
}

/** Opens the newest regular run in Draft status and returns its ID, e.g. "PR-2027-01-001". */
export async function openLatestRegularDraftRun(page: Page) {
  const draftCell = page.getByRole('cell', { name: 'Draft', exact: true });
  const regularCell = page.getByRole('cell', { name: 'regular', exact: true });
  const draftRow = page
    .locator('tbody tr')
    .filter({ has: draftCell })
    .filter({ has: regularCell })
    .first();
  await expect(
    draftRow,
    'No regular Draft payroll run found - run TC_030 (Create payroll run) first',
  ).toBeVisible();
  const runId = (await draftRow.locator('td').first().innerText()).trim();
  await draftRow.locator('td').first().click();
  return runId;
}

export async function openPayrollRun(page: Page, runId: string) {
  await page.getByText(runId, { exact: true }).first().click();
}
