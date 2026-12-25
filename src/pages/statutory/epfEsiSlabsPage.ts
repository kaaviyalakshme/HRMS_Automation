import { Page, expect } from '@playwright/test';
import { expectHeading } from '../common';

export type EpfEsiSlabsData = {
  /** e.g. "2027-2028" */
  financialYear: string;
  epf: {
    wageCap: string;
    adminMin: string;
    employeeRate: string;
    employerRate: string;
    epsRate: string;
    adminCharges: string;
    edliRate: string;
    /** As in the dropdown, e.g. "Basic + Special Allowance (Vivekananda 2019 SC ruling)" */
    wageBasis: string;
    includeAdminEdliInCtc: boolean;
    autoComputeEmployeeDeductions: boolean;
  };
  esi: {
    employerRegistered: boolean;
    wageThreshold: string;
    employeeRate: string;
    employerRate: string;
  };
  /** YYYY-MM-DD: the date the rates start to apply */
  effectiveDate: string;
  reason: string;
};

// Statutory → EPF/ESI Slabs

export async function openEpfEsiSlabsPage(page: Page) {
  await page.goto('/payroll/statutory-settings');
  await expectHeading(page, 'EPF/ESI Slabs');
}

/** Fills the EPF tab and the ESI tab for one financial year. */
export async function fillEpfEsiSlabs(page: Page, data: EpfEsiSlabsData) {
  // Financial year: the dropdown at the top right
  await page.locator('select').first().selectOption(data.financialYear);

  // EPF tab
  await page.getByRole('button', { name: 'EPF', exact: true }).click();
  await page.getByLabel('Wage Cap (₹)').fill(data.epf.wageCap);
  await page.getByLabel('Admin Min (₹)').fill(data.epf.adminMin);
  await page.getByLabel('Employee Rate (%)').fill(data.epf.employeeRate);
  await page.getByLabel('Employer Rate (%)').fill(data.epf.employerRate);
  await page.getByLabel('EPS Rate (%)').fill(data.epf.epsRate);
  await page.getByLabel('Admin Charges (%)').fill(data.epf.adminCharges);
  await page.getByLabel('EDLI Rate (%)').fill(data.epf.edliRate);
  await page
    .locator('select', { hasText: 'Basic Only' })
    .selectOption({ label: data.epf.wageBasis });
  await page
    .getByRole('checkbox', { name: /Include Admin\/EDLI in CTC/ })
    .setChecked(data.epf.includeAdminEdliInCtc);
  await page
    .getByRole('checkbox', { name: /Auto-compute employee deductions/ })
    .setChecked(data.epf.autoComputeEmployeeDeductions);

  // ESI tab
  await page.getByRole('button', { name: 'ESI', exact: true }).click();
  await page
    .getByRole('checkbox', { name: /Employer registered with ESIC/ })
    .setChecked(data.esi.employerRegistered);
  await page.getByLabel('Wage Threshold (₹)').fill(data.esi.wageThreshold);
  await page.getByLabel('Employee Rate (%)').fill(data.esi.employeeRate);
  await page.getByLabel('Employer Rate (%)').fill(data.esi.employerRate);
}

/**
 * Save Changes → review box → effective date and reason → Confirm & Save Changes.
 * Returns false when the app already had exactly these values ("No statutory settings were changed.").
 */
export async function saveEpfEsiSlabs(page: Page, data: EpfEsiSlabsData) {
  await page.getByRole('button', { name: 'Save Changes', exact: true }).click();

  const reviewDialog = page.getByRole('dialog', { name: 'Review & Confirm Statutory Changes' });
  const noChangesMessage = page.getByText('No statutory settings were changed.');
  await expect(reviewDialog.or(noChangesMessage)).toBeVisible();
  if (await noChangesMessage.isVisible()) {
    return false;
  }

  await reviewDialog.locator('input[type="date"]').fill(data.effectiveDate);
  await reviewDialog.getByPlaceholder('e.g. EPFO Notification No. 2026/01').fill(data.reason);
  await reviewDialog.getByRole('button', { name: 'Confirm & Save Changes' }).click();
  await expect(page.getByText('Statutory settings updated successfully')).toBeVisible();
  await expect(reviewDialog).toBeHidden();
  return true;
}
