import { test } from '@fixtures/test';
import { payGroup, payGroupEmployee } from '@data/payroll/payroll';

export function createPayGroupTests() {
  test('TC_022 Create pay group and assign employee', async ({ dashboardPage, payGroupsPage }) => {
    await dashboardPage.open();
    await payGroupsPage.openFromMenu();
    await payGroupsPage.create(payGroup);

    await payGroupsPage.openPayGroup(payGroup.name);
    await payGroupsPage.assignEmployee(payGroupEmployee);
  });
}
