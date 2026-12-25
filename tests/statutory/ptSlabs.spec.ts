import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openPtSlabsPage,
  createPtSlab,
  filterPtSlabs,
  ptSlabStateHeading,
} from '@pages/statutory/ptSlabsPage';
import { ptSlab } from '@data/statutory/statutory';

export function ptSlabTests() {
  test('TC_045 Create PT slab', async ({ page }) => {
    await openDashboard(page);
    await openPtSlabsPage(page);
    await createPtSlab(page, ptSlab);

    // The state's slab table is listed for that financial year
    await filterPtSlabs(page, ptSlab.state, ptSlab.financialYear);
    await expect(ptSlabStateHeading(page, ptSlab.state)).toBeVisible();
  });
}
