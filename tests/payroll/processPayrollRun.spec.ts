import { test } from '@fixtures/test';
import { skipTourWhenShown } from '@pages/common';
import { goToPayrollRuns, openLatestRegularDraftRun } from '@pages/payroll/payrollRunsPage';
import {
  expectPayrollRunOpened,
  expectRunStatus,
  signOffAllSteps,
  processRun,
  signOffStep,
  approveRun,
  finalizeRun,
  expectRunHasPayslips,
} from '@pages/payroll/payrollRunDetailsPage';

export function processPayrollRunTests() {
  test('TC_031 Process the latest Draft payroll run', async ({ page }) => {
    test.setTimeout(240_000);
    await skipTourWhenShown(page);

    // 1. Open the newest regular Draft run (created by TC_030)
    await goToPayrollRuns(page);
    const runId = await openLatestRegularDraftRun(page);
    await expectPayrollRunOpened(page, runId);
    await expectRunStatus(page, 'Draft');

    // 2. Sign off all 6 pre-flight steps
    await signOffAllSteps(page);

    // 3. Process -> Computed
    await processRun(page);

    // 4. Processing changes Step 6 totals, so sign it off again
    await signOffStep(page, 'Statutory Overrides');

    // 5. Approve -> Approved, 6. Finalize -> Finalized
    await approveRun(page);
    await finalizeRun(page);

    // 7. The run must have produced payslips
    await expectRunHasPayslips(page, runId);
  });
}
