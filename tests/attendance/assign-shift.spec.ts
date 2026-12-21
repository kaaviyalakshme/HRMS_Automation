import { test } from '@fixtures/test';
import { shiftAssignment } from '@data/attendance/attendance';

export function assignShiftTests() {
  test('TC_021 Assign shift to employee', async ({ dashboardPage, shiftsPage }) => {
    await dashboardPage.open();
    await shiftsPage.openFromMenu();
    await shiftsPage.openShift(shiftAssignment.shiftName);

    await shiftsPage.assignEmployee(shiftAssignment);
  });
}
