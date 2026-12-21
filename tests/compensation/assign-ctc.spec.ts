import { test } from '@fixtures/test';
import { ctcAssignment } from '@data/compensation/compensation';

export function assignCtcTests() {
  test('TC_028 Assign CTC to employee', async ({
    dashboardPage,
    employeesPage,
    employeeDetailsPage,
  }) => {
    await dashboardPage.open();
    await employeesPage.openFromMenu();

    await employeesPage.openEmployee(ctcAssignment.employeeName);
    await employeeDetailsPage.expectOpened(ctcAssignment.employeeName);

    await employeeDetailsPage.openTab('Salary');
    await employeeDetailsPage.assignCtc(ctcAssignment);
  });
}
