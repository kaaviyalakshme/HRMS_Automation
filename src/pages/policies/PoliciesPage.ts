import { Page, expect } from '@playwright/test';
import { expectHeading } from '../common';

export type PolicyData = {
  name: string;
  /** Short description, up to 500 characters. */
  summary: string;
  /** The policy text (HTML allowed). */
  content: string;
};

// People → Policies → All Policies

export async function openPoliciesPage(page: Page) {
  await page.locator('a[href="/policies"]', { hasText: /^Policies$/ }).click();
  await expectHeading(page, 'Company Policies');
}

/** Create Policy → name, summary, policy text → Create Policy. Category, effective date (today) and "All Employees" keep their defaults. */
export async function createPolicy(page: Page, policy: PolicyData) {
  const dialog = page.getByRole('dialog', { name: 'Create Policy' });
  await page.getByRole('button', { name: 'Create Policy' }).click();
  await expect(dialog).toBeVisible();

  await dialog.locator('input[maxlength="255"]').fill(policy.name); // Policy Name
  await dialog.getByPlaceholder('Short description of the policy').fill(policy.summary);
  await dialog.getByPlaceholder('Enter policy content (HTML supported)').fill(policy.content);

  await dialog.getByRole('button', { name: 'Create Policy' }).click();
  await expect(dialog).toBeHidden();
}

/** Searches the list and returns the policy's row. */
export async function findPolicy(page: Page, name: string) {
  await page.getByPlaceholder('Search policies...').fill(name);
  return page.locator('tbody tr', { hasText: name });
}
