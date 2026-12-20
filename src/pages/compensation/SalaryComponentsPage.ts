import { BasePage } from '../BasePage';
import { SalaryComponentData } from '@app-types/compensation';

/** Compensation → Salary Components */
export class SalaryComponentsPage extends BasePage {
  async openFromMenu() {
    await this.menu.open('Compensation', 'Salary Components');
    await this.expectHeading('Salary Components');
  }

  async add(component: SalaryComponentData) {
    await this.page.getByRole('button', { name: 'Add Component' }).click();
    await this.input('name-*').fill(component.name);
    await this.input('code-*').fill(component.code);
    await this.chooseByTyping(
      this.page.getByRole('dialog').locator('select').first(),
      component.componentType,
    );
    await this.input('sort-order').fill(component.sortOrder);

    // Tick or untick each option, in the order given in the test data.
    for (const [label, checked] of Object.entries(component.options)) {
      await this.page.getByRole('checkbox', { name: label }).setChecked(checked);
    }

    await this.page.getByRole('button', { name: 'Create Component' }).click();
  }
}
