import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openLaborRulesPage,
  createLaborRuleSet,
  laborRuleSetRow,
} from '@pages/statutory/laborRulesPage';
import { laborRuleSet } from '@data/statutory/statutory';

export function laborRuleTests() {
  test('TC_050 Create labor rule set', async ({ page }) => {
    await openDashboard(page);
    await openLaborRulesPage(page);
    await createLaborRuleSet(page, laborRuleSet);

    // The new rule set is listed
    await expect(laborRuleSetRow(page, laborRuleSet.name)).toBeVisible();
  });
}
