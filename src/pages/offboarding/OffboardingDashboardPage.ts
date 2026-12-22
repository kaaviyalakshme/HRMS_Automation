import { Page, expect } from '@playwright/test';
import { expectHeading, input } from '../common';

export type OffboardingData = {
  /** Typed into the Employee search; the first matching employee is picked. */
  employee: string;
  exitReason: 'Resignation' | 'Termination' | 'Retirement' | 'Contract End';
  /** YYYY-MM-DD */
  resignationDate: string;
  /** YYYY-MM-DD */
  lastWorkingDay: string;
  noticePeriodDays: string;
};

// People → Offboarding → Dashboard (the list of exit checklists)

export async function openOffboardingDashboard(page: Page) {
  await page.locator('a[href="/offboarding"]', { hasText: /^Offboarding$/ }).click();
  await expectHeading(page, 'Offboarding');
}

/** Initiate Offboarding → pick the employee, fill the exit details → Initiate Offboarding. */
export async function initiateOffboarding(page: Page, offboarding: OffboardingData) {
  const dialog = page.getByRole('dialog', { name: 'Initiate Offboarding' });
  await page.getByRole('button', { name: 'Initiate Offboarding' }).click();
  await expect(dialog).toBeVisible();

  // Search the employee and click the first match in the list
  await dialog.getByPlaceholder('Search by name or employee code...').fill(offboarding.employee);
  await dialog.getByRole('button', { name: offboarding.employee }).first().click();

  await dialog
    .locator('select')
    .filter({ hasText: 'Select reason' })
    .selectOption({ label: offboarding.exitReason });
  await input(page, 'resignation-date').fill(offboarding.resignationDate);
  await input(page, 'last-working-day-*').fill(offboarding.lastWorkingDay);
  await input(page, 'notice-period-(days)').fill(offboarding.noticePeriodDays);

  await dialog.getByRole('button', { name: 'Initiate Offboarding' }).click();
  await expect(dialog).toBeHidden();
}

/** Searches the list and returns the employee's rows. */
export async function findOffboarding(page: Page, employee: string) {
  await page.getByPlaceholder('Search by employee or department...').fill(employee);
  return page.locator('tbody tr', { hasText: employee });
}
