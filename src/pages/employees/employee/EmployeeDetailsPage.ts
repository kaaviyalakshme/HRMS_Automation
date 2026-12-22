import { Page, expect } from '@playwright/test';
import { chooseByTyping, expectHeading } from '../../common';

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

// One employee's profile page (opened from the employee list).

export async function expectEmployeeOpened(page: Page, employeeName: string) {
  await expectHeading(page, employeeName);
}

/** Opens a tab of the profile, e.g. 'Salary' or 'Payslips'. */
export async function openEmployeeTab(page: Page, tab: string) {
  await page.getByRole('button', { name: tab, exact: true }).click();
}

/** Salary tab: "Assign CTC" for a new employee, "Revise CTC" once a CTC already exists. */
export async function assignCtc(page: Page, ctc: CtcAssignmentData) {
  await page.getByRole('button', { name: /^(Assign|Revise) CTC$/ }).click();
  await page.locator('input[type="number"]').fill(ctc.annualCtc);
  await chooseByTyping(page, page.locator('select').first(), ctc.template);
  await page.locator('input[type="date"]').fill(ctc.effectiveFrom);
  await chooseByTyping(page, page.locator('select').last(), ctc.reason);
  // Submit button: "Assign" for a first CTC, "Revise" when revising an existing one.
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /^(Assign|Revise)$/ })
    .click();
  await expect(page.getByRole('dialog')).toBeHidden();
}

/** Payslips tab: the row for this pay period with this net pay. */
export function payslipRow(page: Page, payPeriod: string, netPay: string) {
  return page.locator('main tbody tr', { hasText: payPeriod }).filter({ hasText: netPay });
}
