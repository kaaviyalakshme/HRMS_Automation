import { Locator, Page, expect } from '@playwright/test';
import { expectHeading, select } from '../common';

export type TaxDeclarationData = {
  /** e.g. "2026-2027" */
  financialYear: string;
  /** "Old Regime" or "New Regime (Default)". Deductions like 80C only apply to the Old Regime. */
  regime: string;
  /** Amounts for the "Chapter VI-A Deductions" section, by their label exactly as on screen (e.g. "80D - Health Insurance (Self & Family)"). */
  deductions: { label: string; amount: string }[];
};

export type TdsProjectionData = {
  annualGrossIncome: string;
  section80C: string;
  section80D: string;
  hraExemption: string;
};

// Statutory → Tax

export async function openTaxPage(page: Page) {
  // The menu has two links called "Statutory", so open the Tax page directly
  await page.goto('/payroll/tax');
  await expectHeading(page, 'Tax Declarations');
}

/** The amount box next to a deduction label, e.g. "Section 80C". */
function deductionInput(dialog: Locator, label: string) {
  const row = dialog.locator('label', { hasText: label }).locator('xpath=ancestor::div[3]');
  return row.locator('input[type="number"]');
}

/** New Declaration → financial year, regime, deduction amounts → Submit Declaration. */
export async function createTaxDeclaration(page: Page, declaration: TaxDeclarationData) {
  const dialog = page.getByRole('dialog', { name: 'New Tax Declaration' });
  await page.getByRole('button', { name: 'New Declaration' }).click();
  await expect(dialog).toBeVisible();

  await select(page, 'financial-year').selectOption(declaration.financialYear);
  await select(page, 'tax-regime').selectOption({ label: declaration.regime });

  // "Chapter VI-A Deductions" is already open, so its boxes can be filled straight away
  for (const deduction of declaration.deductions) {
    await deductionInput(dialog, deduction.label).fill(deduction.amount);
  }

  // Submit and wait for the app's answer. If the app refuses, the test fails with its message.
  const saved = page.waitForResponse(
    (response) =>
      response.request().method() === 'POST' && response.url().includes('tax-declaration'),
    { timeout: 5000 },
  );
  await dialog.getByRole('button', { name: 'Submit Declaration' }).click();
  const response = await saved;
  if (!response.ok()) {
    throw new Error('Tax declaration refused: ' + (await response.text()));
  }
  await expect(dialog).toBeHidden();
}

/** TDS Projection → gross income and deductions → the calculator shows which regime is better. */
export async function checkTdsProjection(page: Page, projection: TdsProjectionData) {
  const dialog = page.getByRole('dialog', { name: 'TDS Projection Calculator' });
  await page.getByRole('button', { name: 'TDS Projection' }).click();
  await expect(dialog).toBeVisible();

  await dialog
    .getByPlaceholder('Enter your annual gross income')
    .fill(projection.annualGrossIncome);
  await dialog.getByPlaceholder('Max 1,50,000').fill(projection.section80C);
  await dialog.getByPlaceholder('Max 1,00,000').fill(projection.section80D);
  await dialog.getByPlaceholder('HRA', { exact: true }).fill(projection.hraExemption);

  // The result: "New Regime is recommended for you" (or Old Regime)
  await expect(dialog.getByText('is recommended for you')).toBeVisible();
  await expect(dialog.getByText('Monthly TDS').first()).toBeVisible();

  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(dialog).toBeHidden();
}
