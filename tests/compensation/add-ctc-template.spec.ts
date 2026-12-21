import { test } from '@fixtures/test';
import { ctcTemplate } from '@data/compensation/compensation';

export function addCtcTemplateTests() {
  test('TC_027 Add CTC template', async ({ dashboardPage, ctcTemplatesPage }) => {
    await dashboardPage.open();
    await ctcTemplatesPage.openFromMenu();
    await ctcTemplatesPage.add(ctcTemplate);
  });
}
