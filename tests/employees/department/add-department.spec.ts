import { test } from '@fixtures/test';
import { employeeSetup } from '@data/employees/employees';

export function addDepartmentTests() {
  // Links the department to the location created in TC_005.
  test('TC_007 Add department', async ({ dashboardPage, departmentsPage }) => {
    await dashboardPage.open();
    await departmentsPage.openFromMenu();
    await departmentsPage.add(employeeSetup.department);
    await departmentsPage.expectSaved();
  });
}
