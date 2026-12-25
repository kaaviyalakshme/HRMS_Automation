import { Page, expect } from '@playwright/test';
import { expectHeading, selectOptionContaining } from '../common';

export type ReimbursementTypeData = {
  name: string;
  /** Short code in capitals, e.g. "INT1234" */
  code: string;
  /** "Fuel / Mileage", "Food / Meals", "Accommodation", "Travel" or "General" */
  category: string;
  description: string;
  monthlyLimit: string;
  annualLimit: string;
  requiresReceipt: boolean;
  taxableBenefit: boolean;
  /** The section at the start of the dropdown option, e.g. "10(14)(i)" for "10(14)(i) — Duty-related allowance" */
  taxSection: string;
};

// Reimbursements → Types

export async function openReimbursementTypesPage(page: Page) {
  await page.goto('/reimbursements/types');
  await expectHeading(page, 'Reimbursement Types');
}

/** Add Type → name, code, category, description, limits, receipt/tax options → Create Reimbursement Type. */
export async function addReimbursementType(page: Page, type: ReimbursementTypeData) {
  const dialog = page.getByRole('dialog', { name: 'Add Reimbursement Type' });
  await page.getByRole('button', { name: 'Add Type' }).click();
  await expect(dialog).toBeVisible();

  // exact: true, because "e.g., FUEL" would otherwise also match "e.g., Fuel Reimbursement"
  await dialog.getByPlaceholder('e.g., Fuel Reimbursement', { exact: true }).fill(type.name);
  await dialog.getByPlaceholder('e.g., FUEL', { exact: true }).fill(type.code);
  // Category: one of the tiles, e.g. "General – Standard Expense"
  await dialog.getByRole('button', { name: type.category }).click();
  await dialog
    .getByPlaceholder('e.g., Official local travel & conveyance allowance', { exact: true })
    .fill(type.description);

  await dialog.getByLabel('Default Monthly Limit (₹)').fill(type.monthlyLimit);
  await dialog.getByLabel('Default Annual Limit (₹)').fill(type.annualLimit);
  await dialog.getByRole('checkbox', { name: 'Requires Receipt' }).setChecked(type.requiresReceipt);
  await dialog.getByRole('checkbox', { name: 'Taxable Benefit' }).setChecked(type.taxableBenefit);
  // the only dropdown in the form: Income Tax Section / Exemption Rule
  // (the app shortens long option names, so the option is picked by the start of its name, e.g. "10(14)(i)")
  await selectOptionContaining(dialog.locator('select'), type.taxSection);

  await dialog.getByRole('button', { name: 'Create Reimbursement Type' }).click();
  await expect(page.getByText('Reimbursement type created')).toBeVisible();
  await expect(dialog).toBeHidden();
}

/** The type's row in the table. */
export function reimbursementTypeRow(page: Page, name: string) {
  return page.locator('tbody tr', { hasText: name });
}
