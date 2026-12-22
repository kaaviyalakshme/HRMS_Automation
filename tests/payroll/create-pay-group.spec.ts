import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import {
  openPayGroupsPage,
  createPayGroup,
  openPayGroup,
  assignEmployeeToPayGroup,
} from '@pages/payroll/PayGroupsPage';
import { payGroup, payGroupEmployee } from '@data/payroll/payroll';

export function createPayGroupTests() {
  test('TC_029 Create pay group and assign employee', async ({ page }) => {
    await openDashboard(page);
    await openPayGroupsPage(page);
    await createPayGroup(page, payGroup);

    await openPayGroup(page, payGroup.name);
    await assignEmployeeToPayGroup(page, payGroupEmployee);
  });
}
