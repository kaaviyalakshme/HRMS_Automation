import { test, expect } from '@playwright/test';

// The 6 steps of the Pre-flight Checklist
const STEPS = [
  'Leave & Attendance',
  'New Joinees & Exits',
  'Bonus, Revisions, OT',
  'Reimbursements & Ad-hoc',
  'Salary on Hold & Arrears',
  'Statutory Overrides',
];

// The button that signs off a step 
const SIGN_OFF = /Save & Continue|Re-confirm & Continue|Mark Step 6 reviewed|Mark reviewed again/;

test('Process the latest Draft payroll run', async ({ page }) => {
  test.setTimeout(240_000);
  // Close the welcome tour whenever it pops up
  await page.addLocatorHandler(page.getByRole('button', { name: 'Skip Tour' }), (btn) => btn.click());
  const status = (text: string) => page.getByRole('main').getByText(text, { exact: true }).first();

  // 1. Open the newest regular Draft run (create one with newPayrollRun.spec.ts)
  await page.goto('/payroll/runs');
  const draftRow = page
    .locator('tbody tr')
    .filter({ has: page.getByRole('cell', { name: 'Draft', exact: true }) })
    .filter({ has: page.getByRole('cell', { name: 'regular', exact: true }) })
    .first();
  await expect(draftRow, 'No regular Draft payroll run found - run newPayrollRun.spec.ts first').toBeVisible();
  const runId = (await draftRow.locator('td').first().innerText()).trim();
  test.info().annotations.push({ type: 'run', description: runId });
  await draftRow.locator('td').first().click();
  await expect(page.getByRole('heading', { level: 1, name: runId })).toBeVisible();
  await expect(status('Draft')).toBeVisible();

  // 2. Sign off all 6 steps (wait for the tick before moving on)
  for (const step of STEPS) {
    await page.getByRole('button', { name: step }).click();
    await page.getByRole('button', { name: SIGN_OFF }).first().click();
    await expect(page.getByRole('button', { name: `${step} ✓` })).toBeVisible();
  }

  // 3. Process -> Computed
  await page.reload(); // refresh so the Process button sees all sign-offs
  await page.getByRole('button', { name: 'Process', exact: true }).click();
  await page.getByRole('button', { name: 'Process payroll', exact: true }).click({ timeout: 30_000 });
  await expect(status('Computed')).toBeVisible({ timeout: 60_000 });

  // 4. Processing changes Step 6 totals, so sign it off again
  await page.getByRole('button', { name: 'Statutory Overrides' }).click();
  await page.getByRole('button', { name: SIGN_OFF }).first().click();

  // 5. Approve -> Approved
  await page.getByRole('button', { name: 'Approve', exact: true }).click();
  await expect(status('Approved')).toBeVisible({ timeout: 60_000 });
  await page.mouse.move(0, 0); // hovering the toast pauses its auto-dismiss
  await expect(page.getByText('Payroll run approved successfully')).toBeHidden({ timeout: 15_000 }); // it covers Finalize

  // 6. Finalize -> Finalized
  await page.getByRole('button', { name: 'Finalize', exact: true }).click();
  await expect(status('Finalized')).toBeVisible({ timeout: 60_000 });

  // 7. The run must have produced payslips, otherwise there is nothing to release
  await expect(
    page.getByText('No payslips in this run'),
    `${runId} finalized with 0 payslips (e.g. a bonus run with no bonus entries) - use a regular Draft run`,
  ).toBeHidden();
  await expect(page.locator('tbody tr').filter({ hasText: /EMP-\d+/ }).first()).toBeVisible({ timeout: 30_000 });
});
