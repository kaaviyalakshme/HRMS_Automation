import { Page, expect } from '@playwright/test';
import { expectHeading, input, openMenu } from '../common';

export type BonusPlanData = {
  /** Letters (and numbers), no special symbols. */
  name: string;
  displayInPayslip: string;
  /** "Annual", "Performance", "Festival", "Retention", "Spot" or "Statutory". */
  bonusType: string;
  /** "Fixed Amount", "% of Basic", "% of Gross" or "% of CTC". */
  calculationMethod: string;
  /** Rupees for "Fixed Amount", otherwise a percentage (0 – 100). */
  amount: string;
  /** YYYY-YYYY, e.g. "2026-2027". */
  financialYear: string;
  eligibilityMinDays: string;
};

// Compensation → Bonus

export async function openBonusPage(page: Page) {
  await openMenu(page, 'Compensation', 'Bonus');
  await expectHeading(page, 'Bonus Management');
}

/** New Bonus Plan → fill the details → Create Plan. */
export async function createBonusPlan(page: Page, plan: BonusPlanData) {
  const dialog = page.getByRole('dialog', { name: 'Create Bonus Plan' });
  await page.getByRole('button', { name: 'New Bonus Plan' }).click();
  await expect(dialog).toBeVisible();

  await input(page, 'plan-name-*').fill(plan.name);
  await input(page, 'display-in-payslip').fill(plan.displayInPayslip);
  await dialog
    .locator('select')
    .filter({ hasText: 'Festival' })
    .selectOption({ label: plan.bonusType });
  await dialog
    .locator('select')
    .filter({ hasText: '% of Basic' })
    .selectOption({ label: plan.calculationMethod });
  await dialog.locator('input[type="number"]').first().fill(plan.amount); // Amount * (or Percentage *)
  await input(page, 'financial-year-*').fill(plan.financialYear);
  await input(page, 'eligibility-(min-days)').fill(plan.eligibilityMinDays);

  await dialog.getByRole('button', { name: 'Create Plan' }).click();
  await expect(dialog).toBeHidden();
}

/** The bonus plan's row in the table. */
export function bonusPlanRow(page: Page, name: string) {
  return page.locator('tbody tr', { hasText: name });
}
