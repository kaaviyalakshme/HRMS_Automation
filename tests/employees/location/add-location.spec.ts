import { test } from '@fixtures/test';
import { employeeSetup } from '@data/employees/employees';

export function addLocationTests() {
  test('TC_005 Add location', async ({ dashboardPage, locationsPage }) => {
    await dashboardPage.open();
    await locationsPage.openFromMenu();
    await locationsPage.add(employeeSetup.location);
    await locationsPage.expectSaved();
  });
}
