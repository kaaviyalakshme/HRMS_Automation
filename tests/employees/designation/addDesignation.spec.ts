import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openDesignationsPage,
  addDesignation,
  expectDesignationSaved,
} from '@pages/employees/designation/designationsPage';
import { employeeSetup } from '@data/employees/employees';

export function addDesignationTests() {
  test('TC_006 Add designation', async ({ page }) => {
    await openDashboard(page);
    await openDesignationsPage(page);
    await addDesignation(page, employeeSetup.designation);
    await expectDesignationSaved(page);
  });
}
