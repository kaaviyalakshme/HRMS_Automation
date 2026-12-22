import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import { openEmployeesPage, openEmployee } from '@pages/employees/employee/EmployeesPage';
import {
  expectEmployeeOpened,
  openEmployeeTab,
  assignCtc,
} from '@pages/employees/employee/EmployeeDetailsPage';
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
