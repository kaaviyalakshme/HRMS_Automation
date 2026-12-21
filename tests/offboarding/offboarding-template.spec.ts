import { test, expect } from '@fixtures/test';
import { offboardingTemplate } from '@data/offboarding/offboarding';

export function offboardingTemplateTests() {
  test('TC_014 Create offboarding template', async ({
    dashboardPage,
    offboardingTemplatesPage,
  }) => {
    await dashboardPage.open();
    await offboardingTemplatesPage.openFromMenu();
    await offboardingTemplatesPage.createTemplate(offboardingTemplate);

    // The new template is listed
    const row = await offboardingTemplatesPage.findTemplate(offboardingTemplate.name);
    await expect(row).toBeVisible();
  });
}
