import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openOffboardingTemplatesPage,
  createOffboardingTemplate,
  findOffboardingTemplate,
} from '@pages/offboarding/offboardingTemplatesPage';
import { offboardingTemplate } from '@data/offboarding/offboarding';

export function offboardingTemplateTests() {
  test('TC_014 Create offboarding template', async ({ page }) => {
    await openDashboard(page);
    await openOffboardingTemplatesPage(page);
    await createOffboardingTemplate(page, offboardingTemplate);

    // The new template is listed
    const row = await findOffboardingTemplate(page, offboardingTemplate.name);
    await expect(row).toBeVisible();
  });
}
