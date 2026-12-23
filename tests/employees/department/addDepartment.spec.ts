import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openDepartmentsPage,
  addDepartment,
  expectDepartmentSaved,
} from '@pages/employees/department/departmentsPage';
import { employeeSetup } from '@data/employees/employees';

export function addDepartmentTests() {
  // Links the department to the location created in TC_005.
  test('TC_007 Add department', async ({ page }) => {
    await openDashboard(page);
    await openDepartmentsPage(page);
    await addDepartment(page, employeeSetup.department);
    await expectDepartmentSaved(page);
  });
}
