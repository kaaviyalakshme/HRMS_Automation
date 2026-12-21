import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';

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

/** People → Assets → All Assets */
export class AssetsPage extends BasePage {
  readonly addDialog = this.page.getByRole('dialog', { name: 'Add New Asset' });
  readonly searchBox = this.page.getByPlaceholder('Search assets...');

  async openFromMenu() {
    await this.page.locator('a[href="/assets"]', { hasText: /^Assets$/ }).click();
    await this.expectHeading('Asset Management');
  }

  /** Add Asset → fill the details → Create Asset. */
  async addAsset(asset: AssetData) {
    await this.page.getByRole('button', { name: 'Add Asset' }).click();
    await expect(this.addDialog).toBeVisible();

    await this.input('asset-name').fill(asset.name);
    await this.addDialog
      .locator('select')
      .filter({ hasText: 'Monitor' })
      .selectOption({ label: asset.category });
    await this.addDialog
      .locator('select')
      .filter({ hasText: 'Poor' })
      .selectOption({ label: asset.condition });
    await this.input('serial-number').fill(asset.serialNumber);
    await this.input('purchase-date').fill(asset.purchaseDate);
    await this.input('purchase-cost').fill(asset.purchaseCost);
    await this.addDialog.getByPlaceholder('Optional notes...').fill(asset.notes);

    // Listen for the server's answer, then click Create Asset. If it refuses, stop and show why.
    const answerReceived = this.page.waitForResponse(
      (r) => r.url().includes('/assets') && r.request().method() === 'POST',
    );
    await this.addDialog.getByRole('button', { name: 'Create Asset' }).click();
    const answer = await answerReceived;
    if (!answer.ok()) {
      throw new Error(`Asset not created (${answer.status()}): ${await answer.text()}`);
    }
    await expect(this.addDialog).toBeHidden();
  }

  /** Searches the list and returns the asset's row. */
  async findAsset(name: string) {
    await this.searchBox.fill(name);
    return this.page.locator('tbody tr', { hasText: name });
  }
}
