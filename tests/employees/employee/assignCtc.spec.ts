import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import { openEmployeesPage, openEmployee } from '@pages/employees/employee/employeesPage';
import {
  expectEmployeeOpened,
  openEmployeeTab,
  assignCtc,
} from '@pages/employees/employee/employeeDetailsPage';
import { ctcAssignment } from '@data/compensation/compensation';

export function assignCtcTests() {
  test('TC_035 Assign CTC to employee', async ({ page }) => {
    await openDashboard(page);
    await openEmployeesPage(page);

    await openEmployee(page, ctcAssignment.employeeName);
    await expectEmployeeOpened(page, ctcAssignment.employeeName);

    await openEmployeeTab(page, 'Salary');
    await assignCtc(page, ctcAssignment);
  });
}
