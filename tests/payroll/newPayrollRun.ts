import { test } from '@fixtures/test';
import { payrollRun } from '@data/payroll';

export function newPayrollRunTests() {
  test('TC_016 Create new payroll run', async ({ dashboardPage, payrollRunsPage }) => {
    await dashboardPage.open();
    await payrollRunsPage.openFromMenu();
    const period = `${payrollRun.month} ${payrollRun.year}`; // e.g. "January 2027"

    // The app allows only one open Draft per month. If an earlier run left one, use that instead.
    if (await payrollRunsPage.hasDraftRun(period)) {
      test.info().annotations.push({
        type: 'note',
        description: `A Draft run for ${period} already exists - not creating another`,
      });
      return;
    }

    await payrollRunsPage.createRun(payrollRun);
    // The pop-up closed and the run is listed
    await payrollRunsPage.expectRunCreated(period);
  });
}
