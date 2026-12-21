import { test } from '@fixtures/test';
import { salaryComponent } from '@data/compensation/compensation';

export function addSalaryComponentTests() {
  test('TC_026 Add salary component', async ({ dashboardPage, salaryComponentsPage }) => {
    await dashboardPage.open();
    await salaryComponentsPage.openFromMenu();
    await salaryComponentsPage.add(salaryComponent);
  });
}
