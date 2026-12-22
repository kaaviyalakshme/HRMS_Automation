import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import { openAssetsPage, addAsset, findAsset } from '@pages/assets/AssetsPage';
import { asset } from '@data/assets/assets';

export function addAssetTests() {
  test('TC_015 Add asset', async ({ page }) => {
    await openDashboard(page);
    await openAssetsPage(page);
    await addAsset(page, asset);

    // The new asset is listed
    const row = await findAsset(page, asset.name);
    await expect(row).toBeVisible();
  });
}
