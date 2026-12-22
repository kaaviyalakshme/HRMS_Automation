import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import { openCtcTemplatesPage, addCtcTemplate } from '@pages/compensation/CtcTemplatesPage';
import { ctcTemplate } from '@data/compensation/compensation';

export function addCtcTemplateTests() {
  test('TC_034 Add CTC template', async ({ page }) => {
    await openDashboard(page);
    await openCtcTemplatesPage(page);
    await addCtcTemplate(page, ctcTemplate);
  });
}
