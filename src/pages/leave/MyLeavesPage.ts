import { Response, expect } from '@playwright/test';
import { BasePage } from '../BasePage';

/** The details needed to apply for a leave. Dates are written as YYYY-MM-DD, e.g. '2026-12-15'. */
export type LeaveDetails = {
  leaveType: string;
  fromDate: string;
  toDate: string;
  reason: string;
};

/** Employee screen: Engage → My Leaves */
export class MyLeavesPage extends BasePage {
  /** Open the My Leaves page and wait until it has loaded. */
  async open() {
    await this.page.goto('/leaves/my');
    await this.expectHeading('My Leaves');
  }

  /** Open My Leaves and return the days this employee already has leave on. */
  async openAndGetBookedDates() {
    // 1. Start listening for the leave list the page loads, then open the page.
    const listLoaded = this.page.waitForResponse(isLeaveList);
    await this.open();
    const list = await listLoaded;

    // 2. The page loads only 10 leaves. Ask the server again for up to 100,
    //    sending the same login details the page used.
    const url = new URL(list.url());
    url.searchParams.set('page_size', '100'); // change "page_size" in the address to 100
    const headers = await getLoginHeaders(list);
    const answer = await this.page.request.get(url.toString(), { headers });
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
  async applyLeave(leave: LeaveDetails) {
    await this.page.getByRole('button', { name: 'Apply Leave' }).click();
    await this.select('leave-type-*').selectOption({ label: leave.leaveType });
    await this.input('from-date-*').fill(leave.fromDate);
    await this.input('to-date-*').fill(leave.toDate);
    await this.page.locator('input#reason').fill(leave.reason);

    // Start listening for the server's answer, then click Submit.
    const answerReceived = this.page.waitForResponse(isNewLeave);
    await this.page.getByRole('button', { name: 'Submit Request' }).click();
    const answer = await answerReceived;

    // If the HRMS refused the leave, stop and show its reason (e.g. not enough balance).
    if (!answer.ok()) {
      throw new Error('Leave request rejected: ' + (await answer.text()));
    }
  }

  /** The table row of the leave with this reason. */
  row(reason: string) {
    return this.page.getByRole('row').filter({ hasText: reason });
  }

  /**
   * Cancels this employee's still-pending leaves whose reason contains `reasonText`
   * (e.g. "Auto leave" requests left by earlier test runs that stopped before approval).
   * Pending requests hold back leave balance, so without this a new request can be refused.
   * Returns how many were cancelled.
   */
  async cancelPendingLeaves(reasonText: string) {
    const cancelButtons = this.page
      .getByRole('row')
      .filter({ hasText: reasonText })
      .getByRole('button', { name: 'Cancel leave request' });

    let cancelled = 0;
    let left = await cancelButtons.count();
    while (left > 0 && cancelled < 20) {
      await cancelButtons.first().click();
      // "Are you sure you want to cancel this leave request?" → Cancel Request
      await this.page.getByRole('button', { name: 'Cancel Request', exact: true }).click();
      await expect(cancelButtons).toHaveCount(left - 1);
      cancelled++;
      left--;
    }
    return cancelled;
  }
}

// Is this the server answer with the employee's leave list?
function isLeaveList(response: Response) {
  return response.url().includes('/leaves/requests?') && response.request().method() === 'GET';
}

// Is this the server answer to submitting a new leave?
function isNewLeave(response: Response) {
  return response.url().includes('/leaves/requests') && response.request().method() === 'POST';
}

// Copy the headers (login details) the page sent, leaving out the technical ones that start with ':'.
async function getLoginHeaders(response: Response) {
  const pageHeaders = await response.request().allHeaders();
  const headers: Record<string, string> = {};
  for (const name in pageHeaders) {
    if (!name.startsWith(':')) {
      headers[name] = pageHeaders[name];
    }
  }
  return headers;
}

// The next calendar day, e.g. '2026-12-15' → '2026-12-16'.
function nextDay(day: string) {
  const date = new Date(day + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}
