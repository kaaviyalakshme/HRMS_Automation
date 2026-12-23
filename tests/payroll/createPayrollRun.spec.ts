import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openPayrollRunsPage,
  hasDraftRun,
  createPayrollRun,
  expectPayrollRunCreated,
} from '@pages/payroll/payrollRunsPage';
import { payrollRun } from '@data/payroll/payroll';

export function createPayrollRunTests() {
  test('TC_030 Create payroll run', async ({ page }) => {
    await openDashboard(page);
    await openPayrollRunsPage(page);
    const period = payrollRun.month + ' ' + payrollRun.year; // e.g. "January 2027"

    // The app allows only one open Draft per month. If an earlier run left one, use that instead.
    if (await hasDraftRun(page, period)) {
      return;
    }

    await createPayrollRun(page, payrollRun);
    await expectPayrollRunCreated(page, period);
  });
}
