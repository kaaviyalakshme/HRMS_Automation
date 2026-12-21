import { test, expect } from '@fixtures/test';
import { asset } from '@data/assets/assets';

export function addAssetTests() {
  test('TC_015 Add asset', async ({ dashboardPage, assetsPage }) => {
    await dashboardPage.open();
    await assetsPage.openFromMenu();
    await assetsPage.addAsset(asset);

    // The new asset is listed
    const row = await assetsPage.findAsset(asset.name);
    await expect(row).toBeVisible();
  });
}
