import { Page, expect } from '@playwright/test';
import { expectHeading, input, select } from '../common';

export type LeaveTypeData = {
  /** Letters (and numbers), no special symbols, e.g. "Study Leave". */
  name: string;
  /** Starts with a letter: capital letters, numbers, - or _, e.g. "SL". */
  code: string;
  /** e.g. "Casual Leave", "Earned Leave", "Sick Leave". */
  category: string;
  maxDaysPerRequest: string;
  maxConsecutiveDays: string;
  noticeDaysRequired: string;
  carryForward: boolean;
  /** "All", "Male Only" or "Female Only". */
  applicableGender: string;
};

// Shifts → Leave → Types

/** Opens the Leave Types page directly. */
export async function openLeaveTypesPage(page: Page) {
  await page.goto('/leaves/types');
  await expectHeading(page, 'Leave Types');
}

/** Add Leave Type → fill the details → Create. Unit Type stays "Day"; Paid Leave and Requires Approval stay ticked. */
export async function addLeaveType(page: Page, leaveType: LeaveTypeData) {
  const dialog = page.getByRole('dialog', { name: 'Add Leave Type' });
  await page.getByRole('button', { name: 'Add Leave Type' }).click();
  await expect(dialog).toBeVisible();

  await input(page, 'name-*').fill(leaveType.name);
  await input(page, 'code-*').fill(leaveType.code);
  await select(page, 'category-*').selectOption({ label: leaveType.category });
  await input(page, 'max-days-per-request').fill(leaveType.maxDaysPerRequest);
  await input(page, 'max-consecutive-days').fill(leaveType.maxConsecutiveDays);
  await input(page, 'notice-days-required').fill(leaveType.noticeDaysRequired);
  await dialog.getByRole('checkbox', { name: 'Carry Forward' }).setChecked(leaveType.carryForward);
  await select(page, 'applicable-gender').selectOption({ label: leaveType.applicableGender });

  await dialog.getByRole('button', { name: 'Create', exact: true }).click();
  await expect(dialog).toBeHidden();
}

/** The leave type's row in the table. */
export function leaveTypeRow(page: Page, name: string) {
  return page.locator('tbody tr', { hasText: name });
}
