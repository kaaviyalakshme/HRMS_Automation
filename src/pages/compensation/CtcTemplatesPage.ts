import { Page } from '@playwright/test';
import { expectHeading, input, openMenu } from '../common';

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

// Compensation → CTC Templates

export async function openCtcTemplatesPage(page: Page) {
  await openMenu(page, 'Compensation', 'CTC Templates');
  await expectHeading(page, 'CTC Templates');
}

export async function addCtcTemplate(page: Page, template: CtcTemplateData) {
  await page.getByRole('button', { name: 'Add Template' }).click();
  await input(page, 'template-name-*').fill(template.name);
  await input(page, 'description').fill(template.description);
  await input(page, 'min-ctc').fill(template.minCtc);
  await input(page, 'max-ctc').fill(template.maxCtc);
  if (template.isDefault) {
    await page.getByRole('checkbox', { name: 'Set as default template' }).check();
  }

  // Add each component: the last two dropdowns are "component" and "calculation".
  const dialog = page.getByRole('dialog');
  for (const item of template.components) {
    await dialog.locator('select').nth(-2).selectOption({ label: item.component });
    await dialog.locator('select').last().selectOption({ label: item.calculation });
    await dialog.getByPlaceholder('%', { exact: true }).fill(item.percent);
    await dialog.getByRole('button', { name: 'Add', exact: true }).click();
  }

  await page.getByRole('button', { name: 'Create Template' }).click();
}
