import { Page, expect } from '@playwright/test';
import { expectHeading, selectOptionContaining } from '../common';

export type GenerateLetterData = {
  /** Typed into the Employee search; the first match is picked. */
  employee: string;
  /** Name of the block template to use. */
  template: string;
};

// People → Letters → Generate

export async function openGenerateLetterPage(page: Page) {
  await page.locator('a[href="/letters"]', { hasText: /^Letters$/ }).click();
  await page.locator('a[href="/letters/generate"]').click();
  await expectHeading(page, 'Generate Letter');
}

/** Picks the employee and block template, then clicks Generate PDF. */
export async function generateLetterPdf(page: Page, letter: GenerateLetterData) {
  // Employee: search, then click the first match
  await page.getByPlaceholder('Search by name or employee code...').fill(letter.employee);
  await page.getByRole('button', { name: letter.employee }).first().click();

  // Block template: the option reads "<name> (offer) · v1"
  const templateDropdown = page.locator('select').filter({ hasText: 'Select a template…' });
  await selectOptionContaining(templateDropdown, letter.template);

  // Offer letters need a CTC: wait while the app fills in the employee's current CTC
  await expect(page.getByText('Checking active CTC…')).toBeHidden({ timeout: 15_000 });

  await page.getByRole('button', { name: 'Generate PDF' }).click();
  await expectHeading(page, 'Letter generated', 2);
}
