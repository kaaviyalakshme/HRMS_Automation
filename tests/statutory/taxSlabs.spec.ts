import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openTaxSlabsPage,
  openRegimeSlabs,
  addTaxSlab,
  taxSlabRow,
  deleteTaxSlab,
} from '@pages/statutory/taxSlabsPage';
import { taxSlab } from '@data/statutory/statutory';

export function taxSlabTests() {
  test('TC_047 Add tax slab', async ({ page }) => {
    await openDashboard(page);
    await openTaxSlabsPage(page);
    await openRegimeSlabs(page, taxSlab.financialYear, taxSlab.regime);
    await addTaxSlab(page, taxSlab);

    // The new slab is listed in the regime's slab table
    await expect(taxSlabRow(page, taxSlab.rateShown)).toBeVisible();

    // Clean up: payroll uses these slabs, so remove the test slab again
    await deleteTaxSlab(page, taxSlab.rateShown);
  });
}
