import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';

export type PayrollRunData = {
  month: string;
  year: string;
  runType: string;
  attendanceSource: string;
  payGroup: string;
};

/** Payroll → Runs (the list of payroll runs) */
export class PayrollRunsPage extends BasePage {
  readonly rows = this.page.locator('tbody tr');

  async open() {
    await this.page.goto('/payroll/runs');
  }

  async openFromMenu() {
    await this.openMenu('Payroll', 'Runs');
    await this.expectHeading('Payroll Runs');
  }

  async createRun(run: PayrollRunData) {
    await this.page.getByRole('button', { name: 'New Payroll Run' }).click();
    await this.page.getByRole('combobox', { name: 'Month *' }).selectOption(run.month);
    await this.page.getByRole('combobox', { name: 'Year *' }).selectOption(run.year);
    await this.page.getByRole('combobox', { name: 'Run Type' }).selectOption(run.runType);
    await this.page
      .getByRole('combobox', { name: 'Attendance Source' })
      .selectOption(run.attendanceSource);
    await this.page.getByRole('combobox', { name: 'Pay Group' }).selectOption(run.payGroup);

    // Listen for the server's answer, then click Create Run. If it refuses, stop and show why.
    const answerReceived = this.page.waitForResponse(
      (r) => r.url().endsWith('/payroll-runs') && r.request().method() === 'POST',
    );
    await this.page.getByRole('button', { name: 'Create Run' }).click();
    const answer = await answerReceived;
    if (!answer.ok()) {
      throw new Error(`Payroll run not created (${answer.status()}): ${await answer.text()}`);
    }
  }

  /** Is there already a regular Draft run for this period (e.g. "January 2027")? */
  async hasDraftRun(period: string) {
    await expect(this.rows.first()).toBeVisible();
    const draft = this.rows
      .filter({ hasText: period })
      .filter({ has: this.page.getByRole('cell', { name: 'Draft', exact: true }) });
    return (await draft.count()) > 0;
  }

  /** The New Payroll Run pop-up closed and a run for this period (e.g. "January 2027") is listed. */
  async expectRunCreated(period: string) {
    await expect(this.page.getByRole('dialog', { name: 'New Payroll Run' })).toBeHidden();
    await expect(this.rows.filter({ hasText: new RegExp(period) }).first()).toBeVisible();
  }

  /** Opens the newest regular run in Draft status and returns its ID, e.g. "PR-2027-01-001". */
  async openLatestRegularDraft() {
    const draftRow = this.rows
      .filter({ has: this.page.getByRole('cell', { name: 'Draft', exact: true }) })
      .filter({ has: this.page.getByRole('cell', { name: 'regular', exact: true }) })
      .first();
    await expect(
      draftRow,
      'No regular Draft payroll run found - run TC_018 (Create new payroll run) first',
    ).toBeVisible();
    const runId = (await draftRow.locator('td').first().innerText()).trim();
    await draftRow.locator('td').first().click();
    return runId;
  }

  async openRun(runId: string) {
    await this.page.getByText(runId, { exact: true }).first().click();
  }
}
