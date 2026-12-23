import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openOffboardingDashboard,
  initiateOffboarding,
  findOffboarding,
} from '@pages/offboarding/offboardingDashboardPage';
import { offboarding } from '@data/offboarding/offboarding';

export function offboardingDashboardTests() {
  test('TC_013 Initiate offboarding', async ({ page }) => {
    await openDashboard(page);
    await openOffboardingDashboard(page);
    await initiateOffboarding(page, offboarding);

    // The employee is listed on the Offboarding dashboard
    const rows = await findOffboarding(page, offboarding.employee);
    await expect(rows.first()).toBeVisible();
  });
}
