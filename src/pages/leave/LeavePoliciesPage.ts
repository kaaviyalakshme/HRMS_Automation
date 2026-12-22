import { Page, expect } from '@playwright/test';
import { expectHeading, input, select } from '../common';

export type LeavePolicyData = {
  /** Letters (and numbers), no special symbols. Must be new. */
  name: string;
  /** YYYY-MM-DD */
  effectiveFrom: string;
  description: string;
  /** The leave type this policy gives days for, e.g. "Sick Leave". */
  leaveType: string;
  daysPerYear: string;
  /** "Monthly", "Quarterly", "Half Yearly", "Annually" or "None (upfront)". */
  accrual: string;
};

// Shifts → Leave → Policies

/** Opens the Leave Policies page directly. */
export async function openLeavePoliciesPage(page: Page) {
  await page.goto('/leaves/policies');
  await expectHeading(page, 'Leave Policies');
}

/** New Policy → name, date, description → Add Leave Type (type, days per year, accrual) → Create Policy. */
export async function createLeavePolicy(page: Page, policy: LeavePolicyData) {
  const dialog = page.getByRole('dialog', { name: 'New Leave Policy' });
  await page.getByRole('button', { name: 'New Policy' }).click();
  await expect(dialog).toBeVisible();

  await input(page, 'policy-name-*').fill(policy.name);
  await input(page, 'effective-from-*').fill(policy.effectiveFrom);
  await input(page, 'description').fill(policy.description);

  // One leave type row
  await dialog.getByRole('button', { name: 'Add Leave Type' }).click();
  await select(page, 'leave-type').selectOption({ label: policy.leaveType });
  await input(page, 'days/year').fill(policy.daysPerYear);
  await select(page, 'accrual').selectOption({ label: policy.accrual });

  await dialog.getByRole('button', { name: 'Create Policy' }).click();
  await expect(dialog).toBeHidden();
}
