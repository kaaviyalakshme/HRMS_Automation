import { expect } from '@playwright/test';
import { BasePage } from '../../BasePage';
import { EmployeeData } from '@app-types/employees';

/** Employees → All Employees (the employee list) */
export class EmployeesPage extends BasePage {
  readonly createButton = this.page.getByRole('button', { name: 'Create Employee' });
  readonly searchBox = this.page.getByPlaceholder('Search by name, email, or code...');

  async openFromMenu() {
    await this.menu.open('Employees', 'All Employees');
    await this.expectHeading('Employees');
  }

  async add(employee: EmployeeData) {
    await this.page.getByRole('button', { name: 'Add Employee' }).click();
    await this.input('first-name-*').fill(employee.firstName);
    await this.page.getByLabel('Last Name *').fill(employee.lastName);
    await this.input('official-email-*').fill(employee.email);
    await this.page.locator('input[type="tel"]').fill(employee.phone);
    await this.input('date-of-birth-*').fill(employee.dateOfBirth);
    await this.chooseByTyping(this.select('gender-*'), employee.gender);
    await this.input('date-of-joining-*').fill(employee.dateOfJoining);
    await this.select('department-*').selectOption(employee.department);
    await this.page.getByLabel('Designation *').selectOption(employee.designation);
    await this.createButton.click();
  }

  async expectSaved() {
    await expect(this.createButton).toBeHidden();
  }

  /** Clicks the employee's row in the list. */
  async openEmployee(name: string) {
    await this.page.locator('tbody tr', { hasText: name }).first().click();
  }

  /** Opens /employees, searches by name and clicks the employee. The list sometimes loads empty, so it retries. */
  async searchAndOpen(name: string) {
    const employeeLink = this.page.getByText(name, { exact: true }).first();
    await expect(async () => {
      await this.page.goto('/employees');
      await this.searchBox.fill(name);
      await expect(employeeLink).toBeVisible({ timeout: 10_000 });
    }).toPass({ timeout: 60_000 });
    await employeeLink.click();
  }
}
