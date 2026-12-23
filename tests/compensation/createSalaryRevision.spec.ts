import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openSalaryRevisionsPage,
  createSalaryRevision,
} from '@pages/compensation/salaryRevisionsPage';
import { salaryRevision } from '@data/compensation/compensation';

export function createSalaryRevisionTests() {
  test('TC_036 Create salary revision', async ({ page }) => {
    await openDashboard(page);
    await openSalaryRevisionsPage(page);
    await createSalaryRevision(page, salaryRevision);
  });
}
