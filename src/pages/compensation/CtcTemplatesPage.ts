import { BasePage } from '../BasePage';

export type CtcTemplateComponent = {
  /** Option label, e.g. "Travel Allowance (TA) — earning". */
  component: string;
  /** Option label, e.g. "% of Basic". */
  calculation: string;
  percent: string;
};

export type CtcTemplateData = {
  name: string;
  description: string;
  minCtc: string;
  maxCtc: string;
  isDefault: boolean;
  components: CtcTemplateComponent[];
};

/** Compensation → CTC Templates */
export class CtcTemplatesPage extends BasePage {
  async openFromMenu() {
    await this.openMenu('Compensation', 'CTC Templates');
    await this.expectHeading('CTC Templates');
  }

  async add(template: CtcTemplateData) {
    await this.page.getByRole('button', { name: 'Add Template' }).click();
    await this.input('template-name-*').fill(template.name);
    await this.input('description').fill(template.description);
    await this.input('min-ctc').fill(template.minCtc);
    await this.input('max-ctc').fill(template.maxCtc);
    if (template.isDefault) {
      await this.page.getByRole('checkbox', { name: 'Set as default template' }).check();
    }

    // Add each component: the last two dropdowns are "component" and "calculation".
    const dialog = this.page.getByRole('dialog');
    for (const item of template.components) {
      await dialog.locator('select').nth(-2).selectOption({ label: item.component });
      await dialog.locator('select').last().selectOption({ label: item.calculation });
      await dialog.getByPlaceholder('%', { exact: true }).fill(item.percent);
      await dialog.getByRole('button', { name: 'Add', exact: true }).click();
    }

    await this.page.getByRole('button', { name: 'Create Template' }).click();
  }
}
