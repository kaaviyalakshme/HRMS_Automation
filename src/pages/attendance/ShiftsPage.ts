import { Page, expect } from '@playwright/test';
import { openMenu } from '../common';

export type ShiftData = {
  name: string;
  code: string;
  /** HH:MM */
  startTime: string;
  /** HH:MM */
  endTime: string;
  breakMinutes: string;
  graceMinutes: string;
  description: string;
};

export type ShiftAssignmentData = {
  shiftName: string;
  /** YYYY-MM-DD */
  fromDate: string;
  /** Text typed into "Search employees...". */
  search: string;
  /** Picks the employee by ID, e.g. "EMP-0002" (names can repeat). */
  employeeId: string;
};

// Attendance → Shifts

export async function openShiftsPage(page: Page) {
  await openMenu(page, 'Attendance', 'Shifts');
  await expect(page).toHaveURL(/\/attendance\/shifts/);
}

export async function createShift(page: Page, shift: ShiftData) {
  await page.getByRole('button', { name: 'Create Shift' }).click();
  await page.getByLabel('Shift Name').fill(shift.name);
  await page.getByLabel('Code').fill(shift.code);
  await page.getByLabel('Start Time').fill(shift.startTime);
  await page.getByLabel('End Time').fill(shift.endTime);
  await page.getByLabel('Break (min)').fill(shift.breakMinutes);
  await page.getByLabel('Grace (min)').fill(shift.graceMinutes);
  await page.getByLabel('Description (optional)').fill(shift.description);
  await page.getByRole('button', { name: 'Use Tenant Default' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Create Shift' }).click();
}

/** Clicks the shift in the table to open Shift Details. */
export async function openShift(page: Page, name: string) {
  await page.locator('tbody tr', { hasText: name }).getByText(name).click();
}

/**
 * From Shift Details: assign one employee, picked by employee ID (names can repeat).
 * If the employee is already on this shift (e.g. from an earlier run), it just closes the dialog.
 */
export async function assignEmployeeToShift(page: Page, assignment: ShiftAssignmentData) {
  const dialog = page.getByRole('dialog', { name: /Assign Employees/ });
  await page.getByRole('button', { name: 'Assign Employees' }).click();
  await page.locator('input[type="date"]').fill(assignment.fromDate);
  await page.getByPlaceholder('Search employees...').fill(assignment.search);

  const employee = dialog.getByRole('checkbox', { name: assignment.employeeId });
  await expect(employee).toBeVisible();
  if (await dialog.getByText('Already assigned').isVisible()) {
    await dialog.getByRole('button', { name: 'Cancel' }).click();
    await expect(dialog).toBeHidden();
    return;
  }
  await employee.check();

  // The button label includes the count, e.g. "Assign 1 Employee(s)".
  await dialog.getByRole('button', { name: /^Assign \d+ Employee/ }).click();

  // The dialog closes once the assignment is saved.
  await expect(dialog).toBeHidden();
}
