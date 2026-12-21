import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';

export type OffboardingData = {
  /** Typed into the Employee search; the first matching employee is picked. */
  employee: string;
  exitReason: 'Resignation' | 'Termination' | 'Retirement' | 'Contract End';
  /** YYYY-MM-DD */
  resignationDate: string;
  /** YYYY-MM-DD */
  lastWorkingDay: string;
  noticePeriodDays: string;
};

/** People → Offboarding → Dashboard (the list of exit checklists) */
export class OffboardingDashboardPage extends BasePage {
  readonly initiateDialog = this.page.getByRole('dialog', { name: 'Initiate Offboarding' });
  readonly searchBox = this.page.getByPlaceholder('Search by employee or department...');

  async openFromMenu() {
    await this.page.locator('a[href="/offboarding"]', { hasText: /^Offboarding$/ }).click();
    await this.expectHeading('Offboarding');
  }

  /** Initiate Offboarding → pick the employee, fill the exit details → Initiate Offboarding. */
  async initiateOffboarding(offboarding: OffboardingData) {
    await this.page.getByRole('button', { name: 'Initiate Offboarding' }).click();
    await expect(this.initiateDialog).toBeVisible();

    // Search the employee and click the first match in the list
    await this.initiateDialog
      .getByPlaceholder('Search by name or employee code...')
      .fill(offboarding.employee);
    await this.initiateDialog
      .getByRole('button', { name: new RegExp(offboarding.employee, 'i') })
      .first()
      .click();

    await this.initiateDialog
      .locator('select')
      .filter({ hasText: 'Select reason' })
      .selectOption({ label: offboarding.exitReason });
    await this.input('resignation-date').fill(offboarding.resignationDate);
    await this.input('last-working-day-*').fill(offboarding.lastWorkingDay);
    await this.input('notice-period-(days)').fill(offboarding.noticePeriodDays);

    // Listen for the server's answer, then click Initiate Offboarding. If it refuses, stop and show why.
    const answerReceived = this.page.waitForResponse(
      (r) => r.url().includes('/offboarding') && r.request().method() === 'POST',
    );
    await this.initiateDialog.getByRole('button', { name: 'Initiate Offboarding' }).click();
    const answer = await answerReceived;
    if (!answer.ok()) {
      throw new Error(`Offboarding not initiated (${answer.status()}): ${await answer.text()}`);
    }
    await expect(this.initiateDialog).toBeHidden();
  }

  /** Searches the list and returns the employee's rows. */
  async findChecklist(employee: string) {
    await this.searchBox.fill(employee);
    return this.page.locator('tbody tr', { hasText: employee });
  }
}
