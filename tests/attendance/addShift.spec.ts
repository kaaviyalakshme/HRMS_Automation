import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import { openShiftsPage, createShift } from '@pages/attendance/shiftsPage';
import { shift } from '@data/attendance/attendance';

export function addShiftTests() {
  test('TC_026 Add shift', async ({ page }) => {
    await openDashboard(page);
    await openShiftsPage(page);
    await createShift(page, shift);
  });
}
