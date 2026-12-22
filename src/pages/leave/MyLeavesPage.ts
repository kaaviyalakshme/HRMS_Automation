import { Page, expect } from '@playwright/test';
import { expectHeading, input, select } from '../common';

/** The details needed to apply for a leave. Dates are written as YYYY-MM-DD, e.g. '2026-12-15'. */
export type LeaveDetails = {
  leaveType: string;
  fromDate: string;
  toDate: string;
  reason: string;
};

// Employee screen: Engage → My Leaves

/** Open the My Leaves page and wait until it has loaded. */
export async function openMyLeavesPage(page: Page) {
  await page.goto('/leaves/my');
  await expectHeading(page, 'My Leaves');
}

/** Open My Leaves and return the days this employee already has leave on. */
export async function getBookedLeaveDates(page: Page) {
  // 1. Start listening for the leave list the page loads, then open the page.
  const listLoaded = page.waitForResponse(
    (response) =>
      response.url().includes('/leaves/requests?') && response.request().method() === 'GET',
  );
  await openMyLeavesPage(page);
  const list = await listLoaded;

  // 2. The page loads only 10 leaves. Ask the server again for up to 100,
  //    sending the same login details the page used.
  const url = new URL(list.url());
  url.searchParams.set('page_size', '100'); // change "page_size" in the address to 100
  const headers = await list.request().allHeaders();
  for (const name of Object.keys(headers)) {
    if (name.startsWith(':')) {
      delete headers[name]; // leave out the technical ones that start with ':'
    }
  }
  const answer = await page.request.get(url.toString(), { headers: headers });
  expect(answer.ok(), 'Could not load the existing leaves').toBeTruthy();
  const data = await answer.json();

  // 3. Collect every day of every leave, except rejected or cancelled ones.
  const bookedDays: string[] = [];
  for (const leave of data.items) {
    if (leave.status === 'rejected' || leave.status === 'cancelled') {
      continue;
    }
    let day = leave.from_date;
    while (day <= leave.to_date) {
      bookedDays.push(day);
      day = nextDay(day);
    }
  }
  return bookedDays;
}

/** Fill in the Apply Leave form and submit it. */
export async function applyLeave(page: Page, leave: LeaveDetails) {
  await page.getByRole('button', { name: 'Apply Leave' }).click();
  await select(page, 'leave-type-*').selectOption({ label: leave.leaveType });
  await input(page, 'from-date-*').fill(leave.fromDate);
  await input(page, 'to-date-*').fill(leave.toDate);
  await page.locator('input#reason').fill(leave.reason);

  // Submit, and if the app refuses the leave (e.g. not enough balance), stop and show its reason.
  const responsePromise = page.waitForResponse(
    (response) =>
      response.url().includes('/leaves/requests') && response.request().method() === 'POST',
  );
  await page.getByRole('button', { name: 'Submit Request' }).click();
  const response = await responsePromise;
  if (!response.ok()) {
    throw new Error('Leave request refused: ' + (await response.text()));
  }
}

/** The table row of the leave with this reason. */
export function myLeaveRow(page: Page, reason: string) {
  return page.getByRole('row').filter({ hasText: reason });
}

/**
 * Cancels this employee's still-pending leaves whose reason contains reasonText
 * (e.g. "Auto leave" requests left by earlier test runs that stopped before approval).
 * Pending requests hold back leave balance, so without this a new request can be refused.
 */
export async function cancelPendingLeaves(page: Page, reasonText: string) {
  const cancelButtons = page
    .getByRole('row')
    .filter({ hasText: reasonText })
    .getByRole('button', { name: 'Cancel leave request' });

  // Wait until the leave list has loaded before counting, otherwise nothing is found.
  await expect(page.locator('tbody tr').first()).toBeVisible();

  let left = await cancelButtons.count();
  let cancelled = 0;
  while (left > 0 && cancelled < 20) {
    await cancelButtons.first().click();
    // "Are you sure you want to cancel this leave request?" → Cancel Request
    await page.getByRole('button', { name: 'Cancel Request', exact: true }).click();
    await expect(cancelButtons).toHaveCount(left - 1);
    cancelled++;
    left--;
  }
}

// The next calendar day, e.g. '2026-12-15' → '2026-12-16'.
function nextDay(day: string) {
  const date = new Date(day + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}
