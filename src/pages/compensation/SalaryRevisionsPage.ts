import { Page, expect } from '@playwright/test';
import { expectHeading, openMenu } from '../common';

export type SalaryRevisionData = {
  /** Picked from the employee search, e.g. "Kishore K". */
  employee: string;
  /** e.g. "Annual Increment", "Promotion", "Market Adjustment". */
  revisionType: string;
  /** YYYY-MM-DD. Must not be before the employee's joining date. */
  effectiveDate: string;
  /** Must be higher than the employee's current CTC (for an increment). */
  newCtc: string;
  reason: string;
};

// Compensation → Salary Revisions

export async function openSalaryRevisionsPage(page: Page) {
  await openMenu(page, 'Compensation', 'Salary Revisions');
  await expectHeading(page, 'Salary Revisions');
}

/** New Revision → employee, revision type, new CTC, reason → Create Revision. Current CTC is filled in by the app. */
export async function createSalaryRevision(page: Page, revision: SalaryRevisionData) {
  const dialog = page.getByRole('dialog', { name: 'New Salary Revision' });
  await page.getByRole('button', { name: 'New Revision' }).click();
  await expect(dialog).toBeVisible();

  // Employee: search, click the first match, then wait while the app loads the current CTC
  await dialog.getByPlaceholder('Search by name or employee code...').fill(revision.employee);
  await dialog.getByRole('button', { name: revision.employee }).first().click();
  await expect(dialog.getByText('Loading...')).toBeHidden();

  await dialog
    .locator('select')
    .filter({ hasText: 'Annual Increment' })
    .selectOption({ label: revision.revisionType });
  await dialog.locator('input[type="date"]').fill(revision.effectiveDate);
  await dialog.getByPlaceholder('e.g. 600000').fill(revision.newCtc);
  await dialog.getByPlaceholder('e.g. Annual increment cycle').fill(revision.reason);

  // Click Create Revision and wait for the app's answer.
  // If the app refuses (or shows a message instead of saving), the test fails with that message.
  const saved = page.waitForResponse(
    (response) =>
      response.request().method() === 'POST' && response.url().includes('salary-revision'),
    { timeout: 3000 },
  );
  await dialog.getByRole('button', { name: 'Create Revision' }).click();
  const response = await saved.catch(async () => {
    const message = await page.locator('[role="status"], [role="alert"]').allInnerTexts();
    throw new Error('Salary revision was not sent. Message on screen: ' + message.join(' | '));
  });
  if (!response.ok()) {
    throw new Error('Salary revision refused: ' + (await response.text()));
  }
  await expect(dialog).toBeHidden();
}
