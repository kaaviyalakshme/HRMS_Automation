import { Locator, Page, expect } from '@playwright/test';
import { expectHeading } from '../common';

export type Tds24QData = {
  /** "Q1 (Apr-Jun)", "Q2 (Jul-Sep)", "Q3 (Oct-Dec)" or "Q4 (Jan-Mar)" */
  quarter: string;
  /** e.g. "2026-2027" */
  financialYear: string;
};

export type MonthlyFilingData = {
  /** Short month name as in the dropdown, e.g. "Feb" */
  month: string;
  year: string;
};

export type PtChallanData = MonthlyFilingData & {
  /** e.g. "KA — Karnataka" */
  state: string;
};

export type EsiReturnData = MonthlyFilingData & {
  employerCode: string;
};

export type EpfEcrData = MonthlyFilingData & {
  establishmentCode: string;
};

// Statutory → Statutory (Statutory Filings)

export async function openStatutoryFilingsPage(page: Page) {
  // The menu has two links called "Statutory", so open the page directly
  await page.goto('/payroll/statutory');
  await expectHeading(page, 'Statutory Filings');
}

/** Clicks a top button (e.g. "TDS 24Q") and returns the "Generate TDS 24Q" box that opens. */
async function openGenerateBox(page: Page, filingName: string) {
  await page.getByRole('button', { name: filingName, exact: true }).click();
  const heading = page.getByRole('heading', { name: 'Generate ' + filingName });
  await expect(heading).toBeVisible();
  // the innermost box that holds the heading
  return page.locator('div', { has: heading }).last();
}

/** Clicks Generate and waits for the app's answer. If the app refuses, the test fails with its message. */
async function clickGenerate(page: Page, box: Locator, filingName: string) {
  const saved = page.waitForResponse(
    (response) =>
      response.request().method() === 'POST' && response.url().includes('statutory-filings'),
    { timeout: 15000 },
  );
  await box.getByRole('button', { name: 'Generate', exact: true }).click();
  const response = await saved;
  if (!response.ok()) {
    throw new Error(filingName + ' refused: ' + (await response.text()));
  }
  await expect(page.getByText(filingName + ' generated successfully')).toBeVisible();
}

/** Month dropdown and Year box, used by PT Challan, ESI Return and EPF ECR. */
async function fillMonthAndYear(box: Locator, data: MonthlyFilingData) {
  await box.locator('select').first().selectOption({ label: data.month });
  await box.locator('input[type="number"]').fill(data.year);
}

/** TDS 24Q → quarter and financial year → Generate. */
export async function generateTds24Q(page: Page, data: Tds24QData) {
  const box = await openGenerateBox(page, 'TDS 24Q');
  await box.locator('select').selectOption({ label: data.quarter });
  await box.getByPlaceholder('e.g. 2025-2026').fill(data.financialYear);
  await clickGenerate(page, box, 'TDS 24Q');
}

/** PT Challan → month, year and state → Generate. */
export async function generatePtChallan(page: Page, data: PtChallanData) {
  const box = await openGenerateBox(page, 'PT Challan');
  await fillMonthAndYear(box, data);
  await box.locator('select').nth(1).selectOption({ label: data.state });
  await clickGenerate(page, box, 'PT Challan');
}

/** ESI Return → month, year and employer code → Generate. */
export async function generateEsiReturn(page: Page, data: EsiReturnData) {
  const box = await openGenerateBox(page, 'ESI Return');
  await fillMonthAndYear(box, data);
  await box.getByPlaceholder('Optional').fill(data.employerCode);
  await clickGenerate(page, box, 'ESI Return');
}

/** EPF ECR → month, year and establishment code → Generate. */
export async function generateEpfEcr(page: Page, data: EpfEcrData) {
  const box = await openGenerateBox(page, 'EPF ECR');
  await fillMonthAndYear(box, data);
  await box.getByPlaceholder('Optional').fill(data.establishmentCode);
  await clickGenerate(page, box, 'EPF ECR');
}

/** A filing's row in the table, e.g. filingRow(page, 'EPF ECR', 'Feb 2027'). */
export function filingRow(page: Page, filingName: string, period: string) {
  return page.locator('tbody tr', { hasText: filingName }).filter({ hasText: period }).first();
}
