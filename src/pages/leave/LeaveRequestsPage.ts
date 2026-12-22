import { Page, expect } from '@playwright/test';
import { expectHeading } from '../common';

// Approver screen: Shift → Leave → Requests

/** Open the Leave Requests page and wait until it has loaded. */
export async function openLeaveRequestsPage(page: Page) {
  await page.goto('/leaves/requests');
  await expectHeading(page, 'Leave Requests');
}

/** Show only this employee's pending requests. */
export async function showPendingFor(page: Page, employeeName: string) {
  await page.getByRole('button', { name: 'Pending', exact: true }).click();

  // The employee filter is the dropdown that has the choice "All Employees".
  const employeeFilter = page.locator('select').filter({ hasText: 'All Employees' });

  // The choices are loaded after the page appears, so wait for the employee's choice first.
  try {
    await expect(
      employeeFilter.locator('option', { hasText: employeeName }).first(),
    ).toBeAttached();
  } catch {
    // Not there yet – the check below gives a clear message.
  }

  // Find the choice that contains the employee's name, e.g. "Kishore K".
  const choices = await employeeFilter.locator('option').allTextContents();
  let match = '';
  for (const choice of choices) {
    if (choice.includes(employeeName)) {
      match = choice.trim();
      break;
    }
  }
  if (match === '') {
    throw new Error(
      employeeName + ' is not in the employee filter, so this approver cannot see the request',
    );
  }

  await employeeFilter.selectOption({ label: match });
}

/** The table row of the leave with this reason. */
export function leaveRequestRow(page: Page, reason: string) {
  return page.getByRole('row').filter({ hasText: reason });
}

/** Approve the leave with this reason. */
export async function approveLeave(page: Page, reason: string) {
  await leaveRequestRow(page, reason).getByRole('button', { name: 'Approve request' }).click();

  // The app may ask "Are you sure?". If a box with an Approve / Confirm / Yes button
  // appears within 3 seconds, click it. If no box appears, carry on.
  const confirmButton = page
    .getByRole('dialog')
    .getByRole('button', { name: /^(approve|confirm|yes)/i });
  try {
    await confirmButton.click({ timeout: 3000 });
  } catch {
    // No confirmation box appeared – nothing to do.
  }
}
