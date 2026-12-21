import { test, expect } from '@fixtures/test';
import { checklist } from '@data/onboarding/onboarding';

export function onboardingDashboardTests() {
  test('TC_011 Create onboarding checklist', async ({ dashboardPage, onboardingDashboardPage }) => {
    await dashboardPage.open();
    await onboardingDashboardPage.openFromMenu();
    await onboardingDashboardPage.createChecklist(checklist);

    // The new candidate is listed on the Onboarding dashboard
    const row = await onboardingDashboardPage.findChecklist(
      checklist.personalEmail,
      checklist.candidateName,
    );
    await expect(row).toBeVisible();
  });
}
