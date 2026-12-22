import { Page, expect } from '@playwright/test';
import { chooseByTyping, expectHeading, input, openMenu, select } from '../../common';

export type EmployeeData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  /** YYYY-MM-DD */
  dateOfBirth: string;
  /** Start of the Gender option, e.g. "Ma" for Male. */
  gender: string;
  /** YYYY-MM-DD */
  dateOfJoining: string;
  department: string;
  designation: string;
};

// Employees → All Employees (the employee list)

export async function openEmployeesPage(page: Page) {
  await openMenu(page, 'Employees', 'All Employees');
  await expectHeading(page, 'Employees');
}

export async function addEmployee(page: Page, employee: EmployeeData) {
  await page.getByRole('button', { name: 'Add Employee' }).click();
  await input(page, 'first-name-*').fill(employee.firstName);
  await page.getByLabel('Last Name *').fill(employee.lastName);
  await input(page, 'official-email-*').fill(employee.email);
  await page.locator('input[type="tel"]').fill(employee.phone);
  await input(page, 'date-of-birth-*').fill(employee.dateOfBirth);
  await chooseByTyping(page, select(page, 'gender-*'), employee.gender);
  await input(page, 'date-of-joining-*').fill(employee.dateOfJoining);
  await select(page, 'department-*').selectOption(employee.department);
  await page.getByLabel('Designation *').selectOption(employee.designation);
  await page.getByRole('button', { name: 'Create Employee' }).click();
}

/** The form closes only when the employee was saved. */
export async function expectEmployeeSaved(page: Page) {
  await expect(page.getByRole('button', { name: 'Create Employee' })).toBeHidden();
}

/** Clicks the employee's row in the list. */
export async function openEmployee(page: Page, name: string) {
  await page.locator('tbody tr', { hasText: name }).first().click();
}

/** Opens /employees, searches by name and clicks the employee. The list sometimes loads empty, so it tries up to 3 times. */
export async function searchAndOpenEmployee(page: Page, name: string) {
  const employeeLink = page.getByText(name, { exact: true }).first();
  for (let attempt = 1; attempt <= 3; attempt++) {
    await page.goto('/employees');
    await page.getByPlaceholder('Search by name, email, or code...').fill(name);
    try {
      await expect(employeeLink).toBeVisible({ timeout: 10_000 });
      break; // found it
    } catch {
      if (attempt === 3) {
        throw new Error(name + ' was not found in the employee list');
      }
    }
  }
  await employeeLink.click();
}
