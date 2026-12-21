import { test, expect } from '@fixtures/test';
import { template } from '@data/onboarding/onboarding';

export function onboardingTemplateTests() {
  test('TC_012 Create onboarding template', async ({ dashboardPage, onboardingTemplatesPage }) => {
    await dashboardPage.open();
    await onboardingTemplatesPage.openFromMenu();
    await onboardingTemplatesPage.createTemplate(template);

    // The new template is listed
    const row = await onboardingTemplatesPage.findTemplate(template.name);
    await expect(row).toBeVisible();
  });
}
