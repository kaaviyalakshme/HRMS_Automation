import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openSalaryComponentsPage,
  addSalaryComponent,
} from '@pages/compensation/salaryComponentsPage';
import { salaryComponent } from '@data/compensation/compensation';

export function addSalaryComponentTests() {
  test('TC_033 Add salary component', async ({ page }) => {
    await openDashboard(page);
    await openSalaryComponentsPage(page);
    await addSalaryComponent(page, salaryComponent);
  });
}
