import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import { openShiftsPage, createShift } from '@pages/attendance/ShiftsPage';
import { shift } from '@data/attendance/attendance';

export function addShiftTests() {
  test('TC_026 Add shift', async ({ page }) => {
    await openDashboard(page);
    await openShiftsPage(page);
    await createShift(page, shift);
  });
}
