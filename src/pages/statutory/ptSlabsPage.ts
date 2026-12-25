import { Page, expect } from '@playwright/test';
import { expectHeading } from '../common';

export type PtSlabData = {
  /** As in the dropdown, e.g. "GJ - Gujarat" */
  state: string;
  /** e.g. "2026-2027" */
  financialYear: string;
  slabFrom: string;
  /** Leave as '' for "unlimited" */
  slabTo: string;
  taxAmount: string;
  februaryAdditional: string;
  /** "Monthly", "Half-yearly (TN)" or "Annual" */
  frequency: string;
};

// Statutory → PT Slabs

export async function openPtSlabsPage(page: Page) {
  // The menu has two links called "Statutory", so open the page directly
  await page.goto('/payroll/pt-slabs');
  await expectHeading(page, 'Professional Tax Slabs');
}

/** New PT Slab → state, financial year, slab range, tax amount, frequency → Create Slab. */
export async function createPtSlab(page: Page, slab: PtSlabData) {
  const dialog = page.getByRole('dialog', { name: 'New PT Slab' });
  await page.getByRole('button', { name: 'New PT Slab' }).click();
  await expect(dialog).toBeVisible();

  // State and Financial Year are the first two dropdowns (their labels are not linked to them)
  await dialog.locator('select').nth(0).selectOption({ label: slab.state });
  await dialog.locator('select').nth(1).selectOption(slab.financialYear);
  await dialog.getByLabel('Slab From (₹)').fill(slab.slabFrom);
  await dialog.getByLabel('Slab To (₹)').fill(slab.slabTo);
  await dialog.getByLabel('Tax Amount (₹)').fill(slab.taxAmount);
  await dialog.getByLabel('February Additional (₹)').fill(slab.februaryAdditional);
  await dialog.getByRole('combobox', { name: 'Frequency' }).selectOption({ label: slab.frequency });

  await dialog.getByRole('button', { name: 'Create Slab' }).click();
  await expect(page.getByText('PT slab created')).toBeVisible();
  await expect(dialog).toBeHidden();
}

/** Shows only the slabs of one state and financial year (the filters at the top of the page). */
export async function filterPtSlabs(page: Page, state: string, financialYear: string) {
  // the State and Financial Year filters are the first two dropdowns on the page
  await page.locator('select').nth(0).selectOption({ label: state });
  await page.locator('select').nth(1).selectOption(financialYear);
}

/** The heading of a state's slab table, e.g. "GJ - Gujarat". */
export function ptSlabStateHeading(page: Page, state: string) {
  return page.getByRole('heading', { name: state, exact: true });
}
