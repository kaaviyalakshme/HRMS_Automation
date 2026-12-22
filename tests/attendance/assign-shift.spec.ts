import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import { openShiftsPage, openShift, assignEmployeeToShift } from '@pages/attendance/ShiftsPage';
import { shiftAssignment } from '@data/attendance/attendance';

export function assignShiftTests() {
  test('TC_027 Assign shift to employee', async ({ page }) => {
    await openDashboard(page);
    await openShiftsPage(page);
    await openShift(page, shiftAssignment.shiftName);
    await assignEmployeeToShift(page, shiftAssignment);
  });
}
