import { Page } from '@playwright/test';
import { chooseByTyping, expectHeading, input, openMenu } from '../common';

export type SalaryComponentData = {
  name: string;
  code: string;
  /** Start of the Component Type option, e.g. "De" for Deduction. */
  componentType: string;
  sortOrder: string;
  /** Each checkbox to tick (checked: true) or untick (checked: false), in this order. */
  options: { label: string; checked: boolean }[];
};

// Compensation → Salary Components

export async function openSalaryComponentsPage(page: Page) {
  await openMenu(page, 'Compensation', 'Salary Components');
  await expectHeading(page, 'Salary Components');
}

export async function addSalaryComponent(page: Page, component: SalaryComponentData) {
  await page.getByRole('button', { name: 'Add Component' }).click();
  await input(page, 'name-*').fill(component.name);
  await input(page, 'code-*').fill(component.code);
  await chooseByTyping(
    page,
    page.getByRole('dialog').locator('select').first(),
    component.componentType,
  );
  await input(page, 'sort-order').fill(component.sortOrder);

  // Tick or untick each option, in the order given in the test data.
  for (const option of component.options) {
    await page.getByRole('checkbox', { name: option.label }).setChecked(option.checked);
  }

  await page.getByRole('button', { name: 'Create Component' }).click();
}
