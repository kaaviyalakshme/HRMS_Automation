import { test, expect } from '@fixtures/test';
import { offboarding } from '@data/offboarding/offboarding';

export function offboardingDashboardTests() {
  test('TC_013 Initiate offboarding', async ({ dashboardPage, offboardingDashboardPage }) => {
    await dashboardPage.open();
    await offboardingDashboardPage.openFromMenu();
    await offboardingDashboardPage.initiateOffboarding(offboarding);

    // The employee is listed on the Offboarding dashboard
    const rows = await offboardingDashboardPage.findChecklist(offboarding.employee);
    await expect(rows.first()).toBeVisible();
  });
}
