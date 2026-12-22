import { Page, expect } from '@playwright/test';
import { expectHeading } from '../common';

// Shifts → Leave → Balances

/** Opens the Leave Balances page directly. */
export async function openLeaveBalancesPage(page: Page) {
  await page.goto('/leaves/balances');
  await expectHeading(page, 'Leave Balances');
}

/** Types the employee's name in the search box and clicks the first match. */
export async function searchEmployeeBalance(page: Page, employeeName: string) {
  await page.getByPlaceholder('Search by name or employee code...').fill(employeeName);
  await page.getByRole('button', { name: employeeName }).first().click();
}

/** The balances are shown: "Showing balances for <name>" and at least one leave type card. */
export async function expectBalancesShown(page: Page, employeeName: string) {
  await expect(page.getByText('Showing balances for')).toContainText(employeeName);
  await expect(page.getByRole('heading', { level: 3 }).first()).toBeVisible();
}
