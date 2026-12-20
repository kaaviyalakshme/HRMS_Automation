import { expect } from '@playwright/test';
import { BasePage } from '../../BasePage';
import { DepartmentData } from '@app-types/employees';

/** Employees → Departments */
export class DepartmentsPage extends BasePage {
  readonly createButton = this.page.getByRole('button', { name: 'Create Department' });

  async openFromMenu() {
    await this.menu.open('Employees', 'Departments');
    await this.expectHeading('Departments');
  }

  async add(department: DepartmentData) {
    await this.page.getByRole('button', { name: 'Add Department' }).click();
    await this.input('department-name-*').fill(department.name);
    await this.input('department-code-*').fill(department.code);

    const location = this.select('location');
    if (department.pickLocationBy === 'typing') {
      await this.chooseByTyping(location, department.location);
    } else {
      await this.selectOptionContaining(location, department.location);
    }

    await this.input('description').fill(department.description);
    await this.createButton.click();
  }

  async expectSaved() {
    await expect(this.createButton).toBeHidden();
  }
}
