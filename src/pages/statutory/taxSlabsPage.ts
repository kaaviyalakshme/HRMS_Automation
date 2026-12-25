import { Page, expect } from '@playwright/test';
import { expectHeading } from '../common';

export type TaxSlabData = {
  /** e.g. "2026-2027" */
  financialYear: string;
  /** "New Regime" or "Old Regime" */
  regime: string;
  slabFrom: string;
  /** Leave as '' for "unlimited" */
  slabTo: string;
  /** As a decimal: 0.05 = 5%, 0.30 = 30% */
  taxRate: string;
  /** As a decimal: 0.10 = 10% */
  surchargeRate: string;
  /** Leave as '' if not needed */
  surchargeThreshold: string;
  /** How the rate is shown in the table, e.g. "33.00%" */
  rateShown: string;
};

// Statutory → Tax Slabs

export async function openTaxSlabsPage(page: Page) {
  // The menu has two links called "Statutory", so open the page directly
  await page.goto('/payroll/tax-slabs');
  await expectHeading(page, 'Tax Slabs');
}

/** Picks the financial year and opens the slabs of one regime ("View slabs →" on its card). */
export async function openRegimeSlabs(page: Page, financialYear: string, regime: string) {
  await page.locator('select').first().selectOption(financialYear);

  // the New Regime card comes first, the Old Regime card second
  const cardNumber = regime === 'New Regime' ? 0 : 1;
  await page.getByRole('button', { name: 'View slabs →' }).nth(cardNumber).click();
  await expect(page.getByRole('heading', { name: regime + ' Slabs' })).toBeVisible();
}

/** Add Slab → slab range, tax rate and surcharge → Create Slab. */
export async function addTaxSlab(page: Page, slab: TaxSlabData) {
  const dialog = page.getByRole('dialog', { name: 'New Tax Slab' });
  await page.getByRole('button', { name: 'Add Slab' }).click();
  await expect(dialog).toBeVisible();

  await dialog.getByRole('spinbutton', { name: 'Slab From', exact: true }).fill(slab.slabFrom);
  await dialog.getByRole('spinbutton', { name: 'Slab To', exact: true }).fill(slab.slabTo);
  await dialog.getByRole('spinbutton', { name: 'Tax Rate', exact: true }).fill(slab.taxRate);
  await dialog
    .getByRole('spinbutton', { name: 'Surcharge Rate', exact: true })
    .fill(slab.surchargeRate);
  await dialog
    .getByRole('spinbutton', { name: 'Surcharge Threshold', exact: true })
    .fill(slab.surchargeThreshold);

  await dialog.getByRole('button', { name: 'Create Slab' }).click();
  await expect(page.getByText('Slab created')).toBeVisible();
  await expect(dialog).toBeHidden();
}

/** The slab's row in the regime's slab table, found by its rate, e.g. "33.00%". */
export function taxSlabRow(page: Page, rateShown: string) {
  return page.locator('tbody tr', { hasText: rateShown });
}

/** Deletes a slab (the bin icon on its row, then Delete in the confirm box). */
export async function deleteTaxSlab(page: Page, rateShown: string) {
  const row = taxSlabRow(page, rateShown);
  await row.getByRole('button', { name: 'Delete' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(page.getByText('Slab deleted')).toBeVisible();
  await expect(row).toHaveCount(0);
}
