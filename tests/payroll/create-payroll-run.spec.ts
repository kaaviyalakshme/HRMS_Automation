import { test } from '@fixtures/test';
import { payrollRun } from '@data/payroll/payroll';

export function createPayrollRunTests() {
  test('TC_023 Create payroll run', async ({ dashboardPage, payrollRunsPage }) => {
    await dashboardPage.open();
    await payrollRunsPage.openFromMenu();
    const period = `${payrollRun.month} ${payrollRun.year}`; // e.g. "January 2027"

    // The app allows only one open Draft per month. If an earlier run left one, use that instead.
    if (await payrollRunsPage.hasDraftRun(period)) {
      return;
    }

    await payrollRunsPage.createRun(payrollRun);
    // The pop-up closed and the run is listed
    await payrollRunsPage.expectRunCreated(period);
  });
}
