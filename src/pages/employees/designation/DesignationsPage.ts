import { expect } from '@playwright/test';
import { BasePage } from '../../BasePage';

export type DesignationData = {
  name: string;
  code: string;
  grade: string;
  level: string;
  description: string;
};

/** Employees → Designations */
export class DesignationsPage extends BasePage {
  readonly createButton = this.page.getByRole('button', { name: 'Create Designation' });

  async openFromMenu() {
    await this.openMenu('Employees', 'Designations');
    await this.expectHeading('Designations');
  }

  async add(designation: DesignationData) {
    await this.page.getByRole('button', { name: 'Add Designation' }).click();
    await this.input('name-*').fill(designation.name);
    await this.input('code-*').fill(designation.code);
    await this.input('grade').fill(designation.grade);
    await this.input('level').fill(designation.level);
    await this.input('description').fill(designation.description);
    await this.createButton.click();
  }

  async expectSaved() {
    await expect(this.createButton).toBeHidden();
  }
}
