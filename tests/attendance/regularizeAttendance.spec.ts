import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openRegularizationsPage,
  regularizeForEmployee,
} from '@pages/attendance/regularizationsPage';
import { regularization } from '@data/attendance/attendance';

export function regularizeAttendanceTests() {
  test('TC_028 Regularize attendance for an employee', async ({ page }) => {
    await openDashboard(page);
    await openRegularizationsPage(page);
    await regularizeForEmployee(page, regularization);
  });
}
