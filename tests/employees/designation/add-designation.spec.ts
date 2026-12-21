import { test } from '@fixtures/test';
import { employeeSetup } from '@data/employees/employees';

export function addDesignationTests() {
  test('TC_006 Add designation', async ({ dashboardPage, designationsPage }) => {
    await dashboardPage.open();
    await designationsPage.openFromMenu();
    await designationsPage.add(employeeSetup.designation);
    await designationsPage.expectSaved();
  });
}
