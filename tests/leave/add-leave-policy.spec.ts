import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import { openLeavePoliciesPage, createLeavePolicy } from '@pages/leave/LeavePoliciesPage';
import { leavePolicy } from '@data/leave/leave';

export function addLeavePolicyTests() {
  test('TC_020 Create leave policy', async ({ page }) => {
    await openDashboard(page);
    await openLeavePoliciesPage(page);
    await createLeavePolicy(page, leavePolicy);

    // The new policy is listed
    await expect(page.getByText(leavePolicy.name).first()).toBeVisible();
  });
}
