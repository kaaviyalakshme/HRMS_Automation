import { test } from '@fixtures/test';

export function processPayrollRunTests() {
  test('TC_017 Process the latest Draft payroll run', async ({
    payrollRunsPage,
    payrollRunDetailsPage: run,
  }) => {
    test.setTimeout(240_000);
    await run.skipTourWhenShown();

    // 1. Open the newest regular Draft run (created by TC_016)
    await payrollRunsPage.open();
    const runId = await payrollRunsPage.openLatestRegularDraft();
    test.info().annotations.push({ type: 'run', description: runId });
    await run.expectOpened(runId);
    await run.expectStatus('Draft');

    // 2. Sign off all 6 pre-flight steps
    await run.signOffAllSteps();

    // 3. Process -> Computed
    await run.process();

    // 4. Processing changes Step 6 totals, so sign it off again
    await run.signOffStep('Statutory Overrides');

    // 5. Approve -> Approved, 6. Finalize -> Finalized
    await run.approve();
    await run.finalize();

    // 7. The run must have produced payslips
    await run.expectHasPayslips(runId);
  });
}
