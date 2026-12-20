import { BasePage } from '../BasePage';

export type SalaryComponentOption =
  | 'Taxable'
  | 'Part of CTC'
  | 'Part of Gross'
  | 'Pro-rata (LOP)'
  | 'EPF Applicable'
  | 'ESI Applicable'
  | 'PT Applicable'
  | 'Is Statutory';

export type SalaryComponentData = {
  name: string;
  code: string;
  /** Start of the Component Type option, e.g. "De" for Deduction. */
  componentType: string;
  sortOrder: string;
  /** true = ticked, false = unticked. Applied in this order. */
  options: Partial<Record<SalaryComponentOption, boolean>>;
};

/** Compensation → Salary Components */
export class SalaryComponentsPage extends BasePage {
  async openFromMenu() {
    await this.openMenu('Compensation', 'Salary Components');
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
