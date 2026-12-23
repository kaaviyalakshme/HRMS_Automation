import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openOnboardingTemplatesPage,
  createOnboardingTemplate,
  findOnboardingTemplate,
} from '@pages/onboarding/onboardingTemplatesPage';
import { template } from '@data/onboarding/onboarding';

export function onboardingTemplateTests() {
  test('TC_012 Create onboarding template', async ({ page }) => {
    await openDashboard(page);
    await openOnboardingTemplatesPage(page);
    await createOnboardingTemplate(page, template);

    // The new template is listed
    const row = await findOnboardingTemplate(page, template.name);
    await expect(row).toBeVisible();
  });
}
