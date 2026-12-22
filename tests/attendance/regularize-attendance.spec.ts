import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import {
  openRegularizationsPage,
  regularizeForEmployee,
} from '@pages/attendance/RegularizationsPage';
import { regularization } from '@data/attendance/attendance';

export function regularizeAttendanceTests() {
  test('TC_028 Regularize attendance for an employee', async ({ page }) => {
    await openDashboard(page);
    await openRegularizationsPage(page);
    await regularizeForEmployee(page, regularization);
  });
}
