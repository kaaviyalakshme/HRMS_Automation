import { Page, expect } from '@playwright/test';
import { expectHeading } from '../common';

export type Form16Data = {
  /** Picked from the employee search, e.g. "Kishore K" */
  employee: string;
  /** The employee's code, used in the certificate's file name, e.g. "EMP-0001" */
  employeeCode: string;
  /** e.g. "2026-2027" */
  financialYear: string;
  /** Tick "Regenerate if already exists" */
  regenerateIfExists: boolean;
};

// Statutory → Form 16

export async function openForm16Page(page: Page) {
  await page.goto('/payroll/form16');
  await expectHeading(page, 'Form 16');
}

/** Generate Single → employee, financial year, "Regenerate if already exists" → Generate. */
export async function generateSingleForm16(page: Page, data: Form16Data) {
  await page.getByRole('button', { name: 'Generate Single' }).click();
  const heading = page.getByRole('heading', { name: 'Generate Form 16' });
  await expect(heading).toBeVisible();
  const box = page.locator('div', { has: heading }).last(); // the box that holds the heading

  // Employee: search, then click the first match
  await box.getByPlaceholder('Search by name or employee code...').fill(data.employee);
  await box.getByRole('button', { name: data.employee }).first().click();

  await box.getByPlaceholder('e.g. 2025-2026').fill(data.financialYear);
  await box.getByLabel('Regenerate if already exists').setChecked(data.regenerateIfExists);

  // Generate and wait for the app's answer. If the app refuses, the test fails with its message.
  const saved = page.waitForResponse(
    (response) => response.request().method() === 'POST' && response.url().includes('form-16'),
  );
  await box.getByRole('button', { name: 'Generate', exact: true }).click();
  const response = await saved;
  if (!response.ok()) {
    throw new Error('Form 16 refused: ' + (await response.text()));
  }
  await expect(page.getByText(/Form 16 (re)?generated successfully/)).toBeVisible();
  await expect(heading).toBeHidden();
}

/** Shows the certificates of one financial year (the dropdown above the table). */
export async function showForm16Year(page: Page, financialYear: string) {
  await page.locator('select').first().selectOption(financialYear);
}

/**
 * An employee's Form 16 row in the table. The table shows the file name, not the employee's name,
 * e.g. "Form16_EMP-0001_2026-2027.pdf".
 */
export function form16Row(page: Page, employeeCode: string, financialYear: string) {
  const fileName = 'Form16_' + employeeCode + '_' + financialYear + '.pdf';
  return page.locator('tbody tr', { hasText: fileName });
}
