import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';
import { ShiftAssignmentData, ShiftData } from '@app-types/attendance';

/** Attendance → Shifts */
export class ShiftsPage extends BasePage {
  async openFromMenu() {
    await this.menu.open('Attendance', 'Shifts');
    await expect(this.page).toHaveURL(/\/attendance\/shifts/);
  }

  async create(shift: ShiftData) {
    await this.page.getByRole('button', { name: 'Create Shift' }).click();
    await this.page.getByLabel('Shift Name').fill(shift.name);
    await this.page.getByLabel('Code').fill(shift.code);
    await this.page.getByLabel('Start Time').fill(shift.startTime);
    await this.page.getByLabel('End Time').fill(shift.endTime);
    await this.page.getByLabel('Break (min)').fill(shift.breakMinutes);
    await this.page.getByLabel('Grace (min)').fill(shift.graceMinutes);
    await this.page.getByLabel('Description (optional)').fill(shift.description);
    await this.page.getByRole('button', { name: 'Use Tenant Default' }).click();
    await this.page.getByRole('dialog').getByRole('button', { name: 'Create Shift' }).click();
  }

  /** Clicks the shift in the table to open Shift Details. */
  async openShift(name: string) {
    await this.page.locator('tbody tr', { hasText: name }).getByText(name).click();
  }

  /**
   * From Shift Details: assign one employee, picked by employee ID (names can repeat).
   * Returns false if the employee was already on this shift (e.g. from an earlier run) — nothing to do then.
   */
  async assignEmployee(assignment: ShiftAssignmentData) {
    const dialog = this.page.getByRole('dialog', { name: /Assign Employees/ });
    await this.page.getByRole('button', { name: 'Assign Employees' }).click();
    await this.page.locator('input[type="date"]').fill(assignment.fromDate);
    await this.page.getByPlaceholder('Search employees...').fill(assignment.search);

    const employee = dialog.getByRole('checkbox', { name: new RegExp(assignment.employeeId) });
    await expect(employee).toBeVisible();
    if (await dialog.getByText('Already assigned').isVisible()) {
      await dialog.getByRole('button', { name: 'Cancel' }).click();
      await expect(dialog).toBeHidden();
      return false;
    }
    await employee.check();

    // The button label includes the count, e.g. "Assign 1 Employee(s)".
    await dialog.getByRole('button', { name: /^Assign \d+ Employee/ }).click();

    // The dialog closes once the assignment is saved.
    await expect(dialog).toBeHidden();
    return true;
  }
}
