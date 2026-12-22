import { Page, expect } from '@playwright/test';
import { expectHeading, input } from '../common';

export type FlexiPlanData = {
  name: string;
  /** YYYY-YYYY, e.g. "2026-2027". */
  financialYear: string;
  /** Max annual amount per employee. */
  annualPoolAmount: string;
  /** YYYY-MM-DD */
  effectiveFrom: string;
  /** YYYY-MM-DD, not before effectiveFrom */
  effectiveTo: string;
  description: string;
};

// Compensation → Flexi Benefits

export async function openFlexiBenefitsPage(page: Page) {
  // The menu has two "Flexi Benefits" links (admin and My Flexi), so open the admin page directly
  await page.goto('/payroll/flexi-benefits');
  await expectHeading(page, 'Flexi Benefits');
}

/** New Plan → fill the details → Create Plan. */
export async function createFlexiPlan(page: Page, plan: FlexiPlanData) {
  const dialog = page.getByRole('dialog', { name: 'Create Flexi Plan' });
  await page.getByRole('button', { name: 'New Plan' }).click();
  await expect(dialog).toBeVisible();

  await input(page, 'plan-name-*').fill(plan.name);
  await input(page, 'financial-year-*').fill(plan.financialYear);
  await input(page, 'annual-pool-amount-*').fill(plan.annualPoolAmount);
  await input(page, 'effective-from-*').fill(plan.effectiveFrom);
  await input(page, 'effective-to').fill(plan.effectiveTo);
  await input(page, 'description').fill(plan.description);

  await dialog.getByRole('button', { name: 'Create Plan' }).click();
  await expect(dialog).toBeHidden();
}

/** The flexi plan's row in the table. */
export function flexiPlanRow(page: Page, name: string) {
  return page.locator('tbody tr', { hasText: name });
}
