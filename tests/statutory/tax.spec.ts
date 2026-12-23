import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import { openTaxPage, createTaxDeclaration, checkTdsProjection } from '@pages/statutory/taxPage';
import { taxDeclaration, tdsProjection } from '@data/statutory/statutory';

export function taxTests() {
  test('TC_039 Create tax declaration', async ({ page }) => {
    await openDashboard(page);
    await openTaxPage(page);
    await createTaxDeclaration(page, taxDeclaration);
  });

  test('TC_040 Check TDS projection', async ({ page }) => {
    await openDashboard(page);
    await openTaxPage(page);
    await checkTdsProjection(page, tdsProjection);
  });
}
