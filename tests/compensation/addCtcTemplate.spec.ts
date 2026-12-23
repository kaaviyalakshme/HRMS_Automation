import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import { openCtcTemplatesPage, addCtcTemplate } from '@pages/compensation/ctcTemplatesPage';
import { ctcTemplate } from '@data/compensation/compensation';

export function addCtcTemplateTests() {
  test('TC_034 Add CTC template', async ({ page }) => {
    await openDashboard(page);
    await openCtcTemplatesPage(page);
    await addCtcTemplate(page, ctcTemplate);
  });
}
