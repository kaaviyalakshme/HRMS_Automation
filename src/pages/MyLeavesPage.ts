import { Page, Response, expect } from '@playwright/test';

// The details needed to apply for a leave. Dates are written as YYYY-MM-DD, e.g. '2026-12-15'.
type LeaveDetails = {
  leaveType: string;
  fromDate: string;
  toDate: string;
  reason: string;
};

// Employee screen: Engage → My Leaves
export class MyLeavesPage {
  constructor(private page: Page) {}

  // Open the My Leaves page and wait until it has loaded.
  async open() {
    await this.page.goto('/leaves/my');
    await expect(this.page.getByRole('heading', { level: 1, name: 'My Leaves' })).toBeVisible();
  }

  // Open My Leaves and return the days this employee already has leave on.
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

  // Fill in the Apply Leave form and submit it.
  async applyLeave(leave: LeaveDetails) {
    await this.page.getByRole('button', { name: 'Apply Leave' }).click();
    await this.page.locator('select[id="leave-type-*"]').selectOption({ label: leave.leaveType });
    await this.page.locator('input[id="from-date-*"]').fill(leave.fromDate);
    await this.page.locator('input[id="to-date-*"]').fill(leave.toDate);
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

  // The table row of the leave with this reason.
  row(reason: string) {
    return this.page.getByRole('row').filter({ hasText: reason });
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
