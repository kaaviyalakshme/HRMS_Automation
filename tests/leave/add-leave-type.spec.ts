import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import { openLeaveTypesPage, addLeaveType, leaveTypeRow } from '@pages/leave/LeaveTypesPage';
import { leaveType } from '@data/leave/leave';

export function addLeaveTypeTests() {
  test('TC_019 Add leave type', async ({ page }) => {
    await openDashboard(page);
    await openLeaveTypesPage(page);
    await addLeaveType(page, leaveType);

    // The new leave type is listed with its code
    await expect(leaveTypeRow(page, leaveType.name)).toContainText(leaveType.code);
  });
}
