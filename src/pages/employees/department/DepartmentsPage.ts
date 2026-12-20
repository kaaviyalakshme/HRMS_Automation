import { expect } from '@playwright/test';
import { BasePage } from '../../BasePage';

export type DepartmentData = {
  name: string;
  code: string;
  location: string;
  description: string;
};

/** Employees → Departments */
export class DepartmentsPage extends BasePage {
  readonly createButton = this.page.getByRole('button', { name: 'Create Department' });

  async openFromMenu() {
    await this.openMenu('Employees', 'Departments');
    await this.expectHeading('Departments');
  }

  async add(department: DepartmentData) {
    await this.page.getByRole('button', { name: 'Add Department' }).click();
    await this.input('department-name-*').fill(department.name);
    await this.input('department-code-*').fill(department.code);

    await this.selectOptionContaining(this.select('location'), department.location);

    await this.input('description').fill(department.description);
    await this.createButton.click();
  }

  async expectSaved() {
    await expect(this.createButton).toBeHidden();
  }
}
