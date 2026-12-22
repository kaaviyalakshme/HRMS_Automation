import { Page, expect } from '@playwright/test';
import { expectHeading, input, openMenu, select, selectOptionContaining } from '../../common';

export type DepartmentData = {
  name: string;
  code: string;
  location: string;
  description: string;
};

// Employees → Departments

export async function openDepartmentsPage(page: Page) {
  await openMenu(page, 'Employees', 'Departments');
  await expectHeading(page, 'Departments');
}

export async function addDepartment(page: Page, department: DepartmentData) {
  await page.getByRole('button', { name: 'Add Department' }).click();
  await input(page, 'department-name-*').fill(department.name);
  await input(page, 'department-code-*').fill(department.code);
  await selectOptionContaining(select(page, 'location'), department.location);
  await input(page, 'description').fill(department.description);
  await page.getByRole('button', { name: 'Create Department' }).click();
}

/** The form closes only when the department was saved. */
export async function expectDepartmentSaved(page: Page) {
  await expect(page.getByRole('button', { name: 'Create Department' })).toBeHidden();
}
