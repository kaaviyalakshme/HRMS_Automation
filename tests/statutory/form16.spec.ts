import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openForm16Page,
  generateSingleForm16,
  showForm16Year,
  form16Row,
} from '@pages/statutory/form16Page';
import { form16 } from '@data/statutory/statutory';

export function form16Tests() {
  test('TC_049 Generate single Form 16', async ({ page }) => {
    await openDashboard(page);
    await openForm16Page(page);
    await generateSingleForm16(page, form16);

    // The employee's certificate is listed for that financial year
    await showForm16Year(page, form16.financialYear);
    await expect(form16Row(page, form16.employeeCode, form16.financialYear)).toBeVisible();
  });
}
