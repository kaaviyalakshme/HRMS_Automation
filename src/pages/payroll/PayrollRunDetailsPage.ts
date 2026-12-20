import { Download, expect } from '@playwright/test';
import { BasePage } from '../BasePage';

/** The 6 steps of the Pre-flight Checklist. */
export const PRE_FLIGHT_STEPS = [
  'Leave & Attendance',
  'New Joinees & Exits',
  'Bonus, Revisions, OT',
  'Reimbursements & Ad-hoc',
  'Salary on Hold & Arrears',
  'Statutory Overrides',
] as const;

export type PreFlightStep = (typeof PRE_FLIGHT_STEPS)[number];

/** The button that signs off a step. */
const SIGN_OFF = /Save & Continue|Re-confirm & Continue|Mark Step 6 reviewed|Mark reviewed again/;

export type RunEmployee = { name: string; netPay: string };

/** One payroll run: pre-flight checklist, Process → Approve → Finalize, and its payslips. */
export class PayrollRunDetailsPage extends BasePage {
  /** Employee rows in the run's payslip table. */
  readonly employeeRows = this.page.locator('tbody tr').filter({ hasText: /EMP-\d+/ });

  /** The run's status badge, e.g. "Draft", "Computed". */
  status(text: string) {
    return this.page.getByRole('main').getByText(text, { exact: true }).first();
  }

  async expectOpened(runId: string) {
    await this.expectHeading(runId);
  }

  async expectStatus(text: string, timeout?: number) {
    await expect(this.status(text)).toBeVisible({ timeout });
  }

  /** The pay period shown on the run, e.g. "January 2027". */
  async payPeriod() {
    return this.page
      .getByText(/^[A-Z][a-z]+ \d{4}$/)
      .first()
      .innerText();
  }

  /** Opens a step and signs it off, waiting until the server has saved it. */
  async signOffStep(step: PreFlightStep) {
    await this.page.getByRole('button', { name: step }).click();
    const saved = this.page.waitForResponse(
      (r) => r.url().includes('/step-progress/') && r.request().method() === 'POST',
    );
    await this.page.getByRole('button', { name: SIGN_OFF }).first().click();
    const answer = await saved;
    expect(answer.ok(), `Saving "${step}" failed: ${await answer.text()}`).toBeTruthy();
  }

  /** Signs off all 6 steps, waiting for each tick before moving on. */
  async signOffAllSteps() {
    for (const step of PRE_FLIGHT_STEPS) {
      await this.signOffStep(step);
      // After a save the checklist shows "Refreshing…" for a while before the tick appears.
      await expect(this.page.getByText('Refreshing…')).toBeHidden({ timeout: 30_000 });
      await expect(this.page.getByRole('button', { name: `${step} ✓` })).toBeVisible({
        timeout: 30_000,
      });
    }
  }

  /** Draft → Computed */
  async process() {
    await this.page.reload(); // refresh so the Process button sees all sign-offs
    await this.page.getByRole('button', { name: 'Process', exact: true }).click();
    await this.page
      .getByRole('button', { name: 'Process payroll', exact: true })
      .click({ timeout: 30_000 });
    await this.expectStatus('Computed', 60_000);
  }

  /** Computed → Approved */
  async approve() {
    await this.page.getByRole('button', { name: 'Approve', exact: true }).click();
    await this.expectStatus('Approved', 60_000);
    await this.page.mouse.move(0, 0); // hovering the toast pauses its auto-dismiss
    // The toast covers the Finalize button, so wait for it to go.
    await expect(this.page.getByText('Payroll run approved successfully')).toBeHidden({
      timeout: 15_000,
    });
  }

  /** Approved → Finalized */
  async finalize() {
    await this.page.getByRole('button', { name: 'Finalize', exact: true }).click();
    await this.expectStatus('Finalized', 60_000);
  }

  /** The run must have produced payslips, otherwise there is nothing to release. */
  async expectHasPayslips(runId: string) {
    await expect(
      this.page.getByText('No payslips in this run'),
      `${runId} finalized with 0 payslips (e.g. a bonus run with no bonus entries) - use a regular Draft run`,
    ).toBeHidden();
    await expect(this.employeeRows.first()).toBeVisible({ timeout: 30_000 });
  }

  /** Name and net pay of every employee in the run. */
  async readEmployees() {
    await expect(this.employeeRows.first()).toBeVisible({ timeout: 30_000 });
    const employees: RunEmployee[] = [];
    for (const row of await this.employeeRows.all()) {
      const cells = await row.locator('td').allInnerTexts();
      employees.push({ name: cells[0].split('\n')[0], netPay: cells[4] });
    }
    return employees;
  }

  /** Clicks every "Release" button, one at a time. */
  async releaseAllPayslips() {
    const releaseButtons = this.page.getByRole('button', { name: 'Release', exact: true });
    while (await releaseButtons.count()) {
      await releaseButtons.first().click();
      await expect(this.page.getByText('Payslip released').first()).toBeVisible();
      await this.page.reload(); // refresh the table
      await expect(this.employeeRows.first()).toBeVisible({ timeout: 30_000 });
    }
  }

  /** Downloads one employee's payslip PDF and saves it to `filePath`. */
  async downloadPayslip(employeeName: string, filePath: string): Promise<Download> {
    const row = this.employeeRows.filter({ hasText: employeeName }).first();
    const downloadPromise = this.page.waitForEvent('download'); // listen before clicking
    await row.getByTitle('Download PDF').click();
    const download = await downloadPromise;
    await download.saveAs(filePath);
    return download;
  }
}
