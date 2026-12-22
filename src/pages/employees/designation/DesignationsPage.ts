import { Page, expect } from '@playwright/test';
import { expectHeading, input, openMenu } from '../../common';

export type DesignationData = {
  name: string;
  code: string;
  grade: string;
  level: string;
  description: string;
};

// Employees → Designations

export async function openDesignationsPage(page: Page) {
  await openMenu(page, 'Employees', 'Designations');
  await expectHeading(page, 'Designations');
}

export async function addDesignation(page: Page, designation: DesignationData) {
  await page.getByRole('button', { name: 'Add Designation' }).click();
  await input(page, 'name-*').fill(designation.name);
  await input(page, 'code-*').fill(designation.code);
  await input(page, 'grade').fill(designation.grade);
  await input(page, 'level').fill(designation.level);
  await input(page, 'description').fill(designation.description);
  await page.getByRole('button', { name: 'Create Designation' }).click();
}

/** The form closes only when the designation was saved. */
export async function expectDesignationSaved(page: Page) {
  await expect(page.getByRole('button', { name: 'Create Designation' })).toBeHidden();
}
