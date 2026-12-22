import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import { openBonusPage, createBonusPlan, bonusPlanRow } from '@pages/compensation/BonusPage';
import { bonusPlan } from '@data/compensation/compensation';

export function createBonusPlanTests() {
  test('TC_037 Create bonus plan', async ({ page }) => {
    await openDashboard(page);
    await openBonusPage(page);
    await createBonusPlan(page, bonusPlan);

    // The new plan is listed
    await expect(bonusPlanRow(page, bonusPlan.name)).toBeVisible();
  });
}
