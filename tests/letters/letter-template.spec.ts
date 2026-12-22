import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import {
  openLetterTemplatesPage,
  createLetterTemplate,
  letterTemplateRow,
} from '@pages/letters/LetterTemplatesPage';
import { offerLetterTemplate } from '@data/letters/letters';

export function letterTemplateTests() {
  test('TC_016 Create offer letter template', async ({ page }) => {
    await openDashboard(page);
    await openLetterTemplatesPage(page);
    await createLetterTemplate(page, offerLetterTemplate);

    // The new template is listed
    await expect(letterTemplateRow(page, offerLetterTemplate.name)).toBeVisible();
  });
}
