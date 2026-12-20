import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';

/** Approver screen: Shift → Leave → Requests */
export class LeaveRequestsPage extends BasePage {
  /** Open the Leave Requests page and wait until it has loaded. */
  async open() {
    await this.page.goto('/leaves/requests');
    await this.expectHeading('Leave Requests');
  }

  /** Show only this employee's pending requests. */
  async showPendingFor(employeeName: string) {
    await this.page.getByRole('button', { name: 'Pending', exact: true }).click();

    // The employee filter is the dropdown that has the choice "All Employees".
    const employeeFilter = this.page.locator('select').filter({ hasText: 'All Employees' });

    // The choices are loaded after the page appears, so wait for the employee's choice first.
    await expect(employeeFilter.locator('option', { hasText: employeeName }).first())
      .toBeAttached()
      .catch(() => {});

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
  row(reason: string) {
    return this.page.getByRole('row').filter({ hasText: reason });
  }

  /** Approve the leave with this reason. */
  async approve(reason: string) {
    await this.row(reason).getByRole('button', { name: 'Approve request' }).click();

    // The app may ask "Are you sure?". If a box with an Approve / Confirm / Yes button
    // appears within 3 seconds, click it. If no box appears, carry on.
    const confirmButton = this.page
      .getByRole('dialog')
      .getByRole('button', { name: /^(approve|confirm|yes)/i });
    try {
      await confirmButton.click({ timeout: 3000 });
    } catch {
      // No confirmation box appeared – nothing to do.
    }
  }
}
