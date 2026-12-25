import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openLwfRatesPage,
  createLwfRate,
  filterLwfRates,
  lwfRateRow,
  deleteLwfRate,
} from '@pages/statutory/lwfRatesPage';
import { lwfRate } from '@data/statutory/statutory';

export function lwfRateTests() {
  test('TC_046 Create LWF rate', async ({ page }) => {
    await openDashboard(page);
    await openLwfRatesPage(page);
    await createLwfRate(page, lwfRate);

    // The new rate is listed for that state and financial year
    await filterLwfRates(page, lwfRate.state, lwfRate.financialYear);
    await expect(lwfRateRow(page, lwfRate.stateName)).toBeVisible();

    // Clean up: only one rate per state per year is allowed, so remove it for the next run
    await deleteLwfRate(page, lwfRate.stateName);
  });
}
