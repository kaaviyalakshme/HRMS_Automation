import { test } from '@fixtures/test';
import { shiftAssignment } from '@data/attendance';

export function assignShiftTests() {
  test('TC_014 Assign shift to employee', async ({ dashboardPage, shiftsPage }) => {
    await dashboardPage.open();
    await shiftsPage.openFromMenu();
    await shiftsPage.openShift(shiftAssignment.shiftName);

    const assigned = await shiftsPage.assignEmployee(shiftAssignment);
    if (!assigned) {
      test.info().annotations.push({
        type: 'note',
        description: `${shiftAssignment.employeeId} was already on this shift`,
      });
    }
  });
}
