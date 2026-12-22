import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import {
  openLeaveBalancesPage,
  searchEmployeeBalance,
  expectBalancesShown,
} from '@pages/leave/LeaveBalancesPage';
import { balanceEmployee } from '@data/leave/leave';

export function viewLeaveBalanceTests() {
  test('TC_021 Search an employee and view their leave balance', async ({ page }) => {
    await openDashboard(page);
    await openLeaveBalancesPage(page);
    await searchEmployeeBalance(page, balanceEmployee);
    await expectBalancesShown(page, balanceEmployee);
  });
}
