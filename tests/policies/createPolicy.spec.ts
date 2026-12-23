import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import { openPoliciesPage, createPolicy, findPolicy } from '@pages/policies/policiesPage';
import { policy } from '@data/policies/policies';

export function createPolicyTests() {
  test('TC_018 Create policy', async ({ page }) => {
    await openDashboard(page);
    await openPoliciesPage(page);
    await createPolicy(page, policy);

    // The new policy is listed
    const row = await findPolicy(page, policy.name);
    await expect(row).toBeVisible();
  });
}
