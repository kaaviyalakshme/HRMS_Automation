import { test } from '@fixtures/test';
import { ctcAssignment } from '@data/compensation';

export function assignCtcTests() {
  test('TC_021 Assign CTC to employee', async ({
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
