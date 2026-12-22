import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import {
  openEmployeesPage,
  addEmployee,
  expectEmployeeSaved,
} from '@pages/employees/employee/EmployeesPage';
import { employeeSetup } from '@data/employees/employees';

export function addEmployeeTests() {
  // Uses the department (TC_007) and designation (TC_006) created earlier in this run — nothing is created again.
  test('TC_008 Add employee', async ({ page }) => {
    await openDashboard(page);
    await openEmployeesPage(page);
    await addEmployee(page, employeeSetup.employee);
    await expectEmployeeSaved(page);
  });
}
