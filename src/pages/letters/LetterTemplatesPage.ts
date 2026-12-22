import { Page } from '@playwright/test';
import { expectHeading } from '../common';

export type LetterTemplateData = {
  name: string;
  category:
    'Offer' | 'Appointment' | 'Increment' | 'Promotion' | 'Relieving' | 'Experience' | 'Custom';
  subject: string;
  /** Text of the Header block. */
  heading: string;
  /** Text of the Text block. {{ placeholders }} and <br/> are allowed. */
  body: string;
};

// People → Letters → Templates (block-based letter templates)

export async function openLetterTemplatesPage(page: Page) {
  await page.locator('a[href="/letters"]', { hasText: /^Letters$/ }).click();
  await page.locator('a[href="/letters/templates"]').click();
  await expectHeading(page, 'Letter Templates');
}

/** Create Template → name, category, subject → add Header, Text and Signature blocks → Create Template. */
export async function createLetterTemplate(page: Page, template: LetterTemplateData) {
  await page.getByRole('button', { name: 'Create Template', exact: true }).click();
  await expectHeading(page, 'Create Template');

  await page.getByPlaceholder('e.g. Offer Letter').fill(template.name);
  await page
    .locator('select')
    .filter({ hasText: 'Intern Exit' })
    .selectOption({ label: template.category });
  await page.getByPlaceholder('e.g. Offer of Employment').fill(template.subject);

  // Blocks: Header + Text block + Signature (the signature block comes with default text)
  await page.getByRole('button', { name: 'Header', exact: true }).click();
  await page.getByPlaceholder('Heading text').last().fill(template.heading);
  await page.getByRole('button', { name: 'Text block', exact: true }).click();
  await page
    .getByPlaceholder('Use {{ placeholders }} and <br/> for line breaks')
    .last()
    .fill(template.body);
  await page.getByRole('button', { name: 'Signature', exact: true }).click();

  await page.getByRole('button', { name: 'Create Template', exact: true }).click();
  // Saving goes back to the template list
  await expectHeading(page, 'Letter Templates');
}

/** The template's row in the list. */
export function letterTemplateRow(page: Page, name: string) {
  return page.locator('tbody tr', { hasText: name });
}
