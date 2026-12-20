import { test } from '@fixtures/test';
import { salaryComponent } from '@data/compensation';

export function addSalaryComponentsTests() {
  test('TC_021 Add salary component', async ({ dashboardPage, salaryComponentsPage }) => {
    await dashboardPage.open();
    await salaryComponentsPage.openFromMenu();
    await salaryComponentsPage.add(salaryComponent);
  });
}
