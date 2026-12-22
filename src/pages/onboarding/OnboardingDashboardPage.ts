import { Page, expect } from '@playwright/test';
import { expectHeading, input } from '../common';

export type ChecklistData = {
  /** Letters only — the app refuses numbers in the name. */
  candidateName: string;
  personalEmail: string;
  /** 10 digits starting with 6, 7, 8 or 9. */
  phone: string;
  /** YYYY-MM-DD */
  joiningDate: string;
  employmentType: 'Full Time' | 'Part Time' | 'Contract' | 'Internship';
  department: string;
  designation: string;
};

// People → Onboarding → Dashboard (the list of onboarding checklists)

export async function openOnboardingDashboard(page: Page) {
  await page.locator('a[href="/onboarding"]', { hasText: /^Onboarding$/ }).click();
  await expectHeading(page, 'Onboarding');
}

/** Create Checklist → fill the form → Create Checklist. */
export async function createChecklist(page: Page, checklist: ChecklistData) {
  const dialog = page.getByRole('dialog', { name: 'Create Onboarding Checklist' });
  await page.getByRole('button', { name: 'Create Checklist' }).click();
  await expect(dialog).toBeVisible();

  await input(page, 'candidate-name-*').fill(checklist.candidateName);
  await input(page, 'personal-email-*').fill(checklist.personalEmail);
  await input(page, 'phone').fill(checklist.phone);
  await input(page, 'joining-date-*').fill(checklist.joiningDate);
  // Each dropdown is found by its first choice, e.g. "Select department"
  await dialog
    .locator('select')
    .filter({ hasText: 'Select type...' })
    .selectOption({ label: checklist.employmentType });
  await dialog
    .locator('select')
    .filter({ hasText: 'Select department' })
    .selectOption({ label: checklist.department });
  await dialog
    .locator('select')
    .filter({ hasText: 'Select designation' })
    .selectOption({ label: checklist.designation });

  await dialog.getByRole('button', { name: 'Create Checklist' }).click();
  await expect(dialog).toBeHidden();
}

/** Searches the list and returns the candidate's row. */
export async function findChecklist(page: Page, searchText: string, candidateName: string) {
  await page.getByPlaceholder('Search by name or email...').fill(searchText);
  return page.locator('tbody tr', { hasText: candidateName });
}
