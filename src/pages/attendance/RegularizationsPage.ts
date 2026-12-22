import { Page, expect } from '@playwright/test';
import { expectHeading, openMenu } from '../common';

export type RegularizationData = {
  /** Picked from the employee list, e.g. "Kishore K". */
  employee: string;
  /** HH:MM */
  punchIn: string;
  /** HH:MM, after punchIn */
  punchOut: string;
  /** At least 5 characters. */
  reason: string;
};

// Attendance → Regularizations

export async function openRegularizationsPage(page: Page) {
  await openMenu(page, 'Attendance', 'Regularizations');
  await expectHeading(page, 'Attendance Regularization Approvals');
}

/**
 * Regularize for Employee → pick the employee, punch in/out times, reason → Apply Regularization.
 * The date stays the app's default (yesterday) and "Approve and apply immediately" stays ticked.
 */
export async function regularizeForEmployee(page: Page, regularization: RegularizationData) {
  const dialog = page.getByRole('dialog', { name: 'Regularize Employee Attendance' });
  await page.getByRole('button', { name: 'Regularize for Employee' }).click();
  await expect(dialog).toBeVisible();

  // Employee: open the list, search, click the first match
  await dialog.getByText('Select employee to regularize...').click();
  await dialog
    .getByPlaceholder('Search by name, code, department...')
    .fill(regularization.employee);
  await dialog.getByRole('button', { name: regularization.employee }).first().click();

  await dialog.locator('input[type="time"]').first().fill(regularization.punchIn);
  await dialog.locator('input[type="time"]').last().fill(regularization.punchOut);
  await dialog
    .getByPlaceholder('Explain why regularization is required (min 5 characters)…')
    .fill(regularization.reason);

  await dialog.getByRole('button', { name: 'Apply Regularization' }).click();
  await expect(page.getByText('Attendance regularized and applied immediately')).toBeVisible();
  await expect(dialog).toBeHidden();
}
