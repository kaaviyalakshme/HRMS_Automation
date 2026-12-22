import { Page } from '@playwright/test';
import { expectHeading } from '../common';

// People → Letters → History (all generated letters)

/** Opens the History page directly (clicking the menu right after generating a letter is unreliable). */
export async function openLetterHistoryPage(page: Page) {
  await page.goto('/letters');
  await expectHeading(page, 'Letters');
}

/** The row of the letter made from this template. */
export function letterRow(page: Page, templateName: string) {
  return page.locator('tbody tr', { hasText: templateName });
}
