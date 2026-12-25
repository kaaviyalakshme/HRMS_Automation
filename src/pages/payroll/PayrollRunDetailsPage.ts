import { Page, expect } from '@playwright/test';
import { expectHeading } from '../common';

/** The 6 steps of the Pre-flight Checklist. */
export const PRE_FLIGHT_STEPS = [
  'Leave & Attendance',
  'New Joinees & Exits',
  'Bonus, Revisions, OT',
  'Reimbursements & Ad-hoc',
  'Salary on Hold & Arrears',
  'Statutory Overrides',
];

/** The sign-off button of a step can have any of these names. */
const SIGN_OFF = /Save & Continue|Re-confirm & Continue|Mark Step 6 reviewed|Mark reviewed again/;

export type RunEmployee = { name: string; netPay: string };

// One payroll run: pre-flight checklist, Process → Approve → Finalize, and its payslips.

/** Employee rows in the run's payslip table. */
export function runEmployeeRows(page: Page) {
  return page.locator('tbody tr').filter({ hasText: 'EMP-' });
}

export async function expectPayrollRunOpened(page: Page, runId: string) {
  await expectHeading(page, runId);
}

/** Waits until the run's status badge shows this text, e.g. "Draft", "Computed". */
export async function expectRunStatus(page: Page, status: string, timeout = 10_000) {
  const badge = page.getByRole('main').getByText(status, { exact: true }).first();
  await expect(badge).toBeVisible({ timeout: timeout });
}

/** The pay period shown on the run, e.g. "January 2027". */
export async function getPayPeriod(page: Page) {
  return page
    .getByText(/^[A-Z][a-z]+ \d{4}$/)
    .first()
    .innerText();
}

/** Opens a step and clicks its sign-off button. */
export async function signOffStep(page: Page, step: string) {
  await page.getByRole('button', { name: step }).click();
  await page.getByRole('button', { name: SIGN_OFF }).first().click();

  // If the step still has open items (e.g. new joinees without a CTC), the app asks to confirm
  // with "Acknowledge & Continue". It does not always appear, so this never fails.
  try {
    await page.getByRole('button', { name: 'Acknowledge & Continue' }).click({ timeout: 3000 });
  } catch {
    // No pending items - nothing to confirm.
  }
}

/** Signs off all 6 steps, waiting for each tick before moving on. */
export async function signOffAllSteps(page: Page) {
  for (const step of PRE_FLIGHT_STEPS) {
    await signOffStep(page, step);
    // After a save the checklist shows "Refreshing…" for a while before the tick appears.
    await expect(page.getByText('Refreshing…')).toBeHidden({ timeout: 30_000 });
    await expect(page.getByRole('button', { name: step + ' ✓' })).toBeVisible({ timeout: 30_000 });
  }
}

/** Draft → Computed */
export async function processRun(page: Page) {
  await page.reload(); // refresh so the Process button sees all sign-offs
  await page.getByRole('button', { name: 'Process', exact: true }).click();
  await page
    .getByRole('button', { name: 'Process payroll', exact: true })
    .click({ timeout: 30_000 });
  await expectRunStatus(page, 'Computed', 60_000);
}

/** Computed → Approved */
export async function approveRun(page: Page) {
  await page.getByRole('button', { name: 'Approve', exact: true }).click();
  await expectRunStatus(page, 'Approved', 60_000);
  await page.mouse.move(0, 0); // hovering the toast pauses its auto-dismiss
  // The toast covers the Finalize button, so wait for it to go.
  await expect(page.getByText('Payroll run approved successfully')).toBeHidden({ timeout: 15_000 });
}

/** Approved → Finalized */
export async function finalizeRun(page: Page) {
  await page.getByRole('button', { name: 'Finalize', exact: true }).click();
  await expectRunStatus(page, 'Finalized', 60_000);
}

/** The run must have produced payslips, otherwise there is nothing to release. */
export async function expectRunHasPayslips(page: Page, runId: string) {
  await expect(
    page.getByText('No payslips in this run'),
    runId +
      ' finalized with 0 payslips (e.g. a bonus run with no bonus entries) - use a regular Draft run',
  ).toBeHidden();
  await expect(runEmployeeRows(page).first()).toBeVisible({ timeout: 30_000 });
}

/** Name and net pay of every employee in the run. */
export async function readRunEmployees(page: Page) {
  await expect(runEmployeeRows(page).first()).toBeVisible({ timeout: 30_000 });
  const employees: RunEmployee[] = [];
  for (const row of await runEmployeeRows(page).all()) {
    const cells = await row.locator('td').allInnerTexts();
    employees.push({ name: cells[0].split('\n')[0], netPay: cells[4] });
  }
  return employees;
}

/** Clicks every "Release" button, one at a time. */
export async function releaseAllPayslips(page: Page) {
  const releaseButtons = page.getByRole('button', { name: 'Release', exact: true });
  while ((await releaseButtons.count()) > 0) {
    await releaseButtons.first().click();
    await expect(page.getByText('Payslip released').first()).toBeVisible();
    await page.reload(); // refresh the table
    await expect(runEmployeeRows(page).first()).toBeVisible({ timeout: 30_000 });
  }
}

/** Downloads one employee's payslip PDF and saves it to filePath. */
export async function downloadPayslip(page: Page, employeeName: string, filePath: string) {
  const row = runEmployeeRows(page).filter({ hasText: employeeName }).first();
  const downloadPromise = page.waitForEvent('download'); // listen before clicking
  await row.getByTitle('Download PDF').click();
  const download = await downloadPromise;
  await download.saveAs(filePath);
  return download;
}
