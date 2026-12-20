import { test } from '@fixtures/test';
import { shift } from '@data/attendance';

export function addShiftTests() {
  test('TC_013 Add shift', async ({ dashboardPage, shiftsPage }) => {
    await dashboardPage.open();
    await shiftsPage.openFromMenu();
    await shiftsPage.create(shift);
  });
}
