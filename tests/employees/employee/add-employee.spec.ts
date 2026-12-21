import { test } from '@fixtures/test';
import { employeeSetup } from '@data/employees/employees';

export function addEmployeeTests() {
  // Uses the department (TC_007) and designation (TC_006) created earlier in this run — nothing is created again.
  test('TC_008 Add employee', async ({ dashboardPage, employeesPage }) => {
    await dashboardPage.open();
    await employeesPage.openFromMenu();
    await employeesPage.add(employeeSetup.employee);
    await employeesPage.expectSaved();
  });
}
