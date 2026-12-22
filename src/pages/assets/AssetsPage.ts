import { Page, expect } from '@playwright/test';
import { expectHeading, input } from '../common';

export type AssetData = {
  name: string;
  category: 'Laptop' | 'Monitor' | 'Phone' | 'Keyboard' | 'Headset' | 'Other';
  condition: 'New' | 'Good' | 'Fair' | 'Poor';
  serialNumber: string;
  /** YYYY-MM-DD, today or earlier */
  purchaseDate: string;
  purchaseCost: string;
  notes: string;
};

// People → Assets → All Assets

export async function openAssetsPage(page: Page) {
  await page.locator('a[href="/assets"]', { hasText: /^Assets$/ }).click();
  await expectHeading(page, 'Asset Management');
}

/** Add Asset → fill the details → Create Asset. */
export async function addAsset(page: Page, asset: AssetData) {
  const dialog = page.getByRole('dialog', { name: 'Add New Asset' });
  await page.getByRole('button', { name: 'Add Asset' }).click();
  await expect(dialog).toBeVisible();

  await input(page, 'asset-name').fill(asset.name);
  await dialog
    .locator('select')
    .filter({ hasText: 'Monitor' })
    .selectOption({ label: asset.category });
  await dialog
    .locator('select')
    .filter({ hasText: 'Poor' })
    .selectOption({ label: asset.condition });
  await input(page, 'serial-number').fill(asset.serialNumber);
  await input(page, 'purchase-date').fill(asset.purchaseDate);
  await input(page, 'purchase-cost').fill(asset.purchaseCost);
  await dialog.getByPlaceholder('Optional notes...').fill(asset.notes);

  await dialog.getByRole('button', { name: 'Create Asset' }).click();
  await expect(dialog).toBeHidden();
}

/** Searches the list and returns the asset's row. */
export async function findAsset(page: Page, name: string) {
  await page.getByPlaceholder('Search assets...').fill(name);
  return page.locator('tbody tr', { hasText: name });
}
