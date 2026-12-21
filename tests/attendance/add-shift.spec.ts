import { test } from '@fixtures/test';
import { shift } from '@data/attendance/attendance';

export function addShiftTests() {
  test('TC_020 Add shift', async ({ dashboardPage, shiftsPage }) => {
    await dashboardPage.open();
    await shiftsPage.openFromMenu();
    await shiftsPage.create(shift);
  });
}
