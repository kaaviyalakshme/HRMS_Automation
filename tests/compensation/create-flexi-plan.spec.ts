import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import {
  openFlexiBenefitsPage,
  createFlexiPlan,
  flexiPlanRow,
} from '@pages/compensation/FlexiBenefitsPage';
import { flexiPlan } from '@data/compensation/compensation';

export function createFlexiPlanTests() {
  test('TC_038 Create flexi benefit plan', async ({ page }) => {
    await openDashboard(page);
    await openFlexiBenefitsPage(page);
    await createFlexiPlan(page, flexiPlan);

    // The new plan is listed
    await expect(flexiPlanRow(page, flexiPlan.name)).toBeVisible();
  });
}
