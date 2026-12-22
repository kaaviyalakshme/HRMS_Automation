import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import {
  openOnboardingDashboard,
  createChecklist,
  findChecklist,
} from '@pages/onboarding/OnboardingDashboardPage';
import { checklist } from '@data/onboarding/onboarding';

export function onboardingDashboardTests() {
  test('TC_011 Create onboarding checklist', async ({ page }) => {
    await openDashboard(page);
    await openOnboardingDashboard(page);
    await createChecklist(page, checklist);

    // The new candidate is listed on the Onboarding dashboard
    const row = await findChecklist(page, checklist.personalEmail, checklist.candidateName);
    await expect(row).toBeVisible();
  });
}
