import { expect } from '@playwright/test';
import { BasePage } from '../../BasePage';

export type CtcAssignmentData = {
  employeeName: string;
  annualCtc: string;
  /** Typed into the template dropdown. */
  template: string;
  /** YYYY-MM-DD */
  effectiveFrom: string;
  /** Start of the reason option, typed into the dropdown. */
  reason: string;
};

export type EmployeeTab = 'Salary' | 'Payslips';

/** One employee's profile page (opened from the employee list). */
export class EmployeeDetailsPage extends BasePage {
  async expectOpened(employeeName: string) {
    await this.expectHeading(employeeName);
  }

  async openTab(tab: EmployeeTab) {
    await this.page.getByRole('button', { name: tab, exact: true }).click();
  }

  /** Salary tab: "Assign CTC" for a new employee, "Revise CTC" once a CTC already exists. */
  async assignCtc(ctc: CtcAssignmentData) {
    await this.page.getByRole('button', { name: /^(Assign|Revise) CTC$/ }).click();
    await this.page.locator('input[type="number"]').fill(ctc.annualCtc);
    await this.chooseByTyping(this.page.locator('select').first(), ctc.template);
    await this.page.locator('input[type="date"]').fill(ctc.effectiveFrom);
    await this.chooseByTyping(this.page.locator('select').last(), ctc.reason);
    // Submit button: "Assign" for a first CTC, "Revise" when revising an existing one.
    await this.page
      .getByRole('dialog')
      .getByRole('button', { name: /^(Assign|Revise)$/ })
      .click();
    await expect(this.page.getByRole('dialog')).toBeHidden();
  }

  /** Payslips tab: the row for this pay period with this net pay. */
  payslipRow(payPeriod: string, netPay: string) {
    return this.page.locator('main tbody tr', { hasText: payPeriod }).filter({ hasText: netPay });
  }
}
