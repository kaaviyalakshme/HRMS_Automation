import { Page, expect } from '@playwright/test';
import { expectHeading } from '../common';

export type LaborRuleSetData = {
  /** State code from the "State / UT" dropdown, e.g. "KA" for Karnataka */
  stateCode: string;
  name: string;
  description: string;
  /** YYYY-MM-DD */
  effectiveFrom: string;
  /** YYYY-MM-DD */
  effectiveTo: string;
  priority: string;
};

// Statutory → Labor Rules

export async function openLaborRulesPage(page: Page) {
  await page.goto('/payroll/labor-rules');
  await expectHeading(page, 'Labor Rules');
}

/** New Rule Set → state, name, description, dates, priority → Create Rule Set. */
export async function createLaborRuleSet(page: Page, ruleSet: LaborRuleSetData) {
  const dialog = page.getByRole('dialog', { name: 'Create Labor Rule Set' });
  await page.getByRole('button', { name: 'New Rule Set' }).click();
  await expect(dialog).toBeVisible();

  // The form's boxes are found by their "name" (state_code, name, description, ...)
  await dialog.locator('select[name="state_code"]').selectOption(ruleSet.stateCode);
  await dialog.locator('input[name="name"]').fill(ruleSet.name);
  await dialog.locator('input[name="description"]').fill(ruleSet.description);
  await dialog.locator('input[name="effective_from"]').fill(ruleSet.effectiveFrom);
  await dialog.locator('input[name="effective_to"]').fill(ruleSet.effectiveTo);
  await dialog.locator('input[name="priority"]').fill(ruleSet.priority);

  await dialog.getByRole('button', { name: 'Create Rule Set' }).click();
  await expect(page.getByText('Labor rules seeded from state template')).toBeVisible();
  await expect(dialog).toBeHidden();
}

/** The rule set's row in the table. */
export function laborRuleSetRow(page: Page, name: string) {
  return page.locator('tbody tr', { hasText: name });
}
