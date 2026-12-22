import { Page, expect } from '@playwright/test';
import { expectHeading, input } from '../common';

export type HolidayType = 'National' | 'Regional' | 'Restricted' | 'Company';

export type HolidayData = {
  name: string;
  /** YYYY-MM-DD, must be in the calendar's year */
  date: string;
  type: HolidayType;
  description?: string;
};

// One holiday calendar (opened from the Holidays list): its holidays and the Add Holiday form.

export async function expectHolidayCalendarOpened(page: Page, calendarName: string) {
  await expectHeading(page, calendarName);
}

/** Add Holiday → Holiday Name, Date, Type, Description → Add Holiday. */
export async function addHoliday(page: Page, holiday: HolidayData) {
  const dialog = page.getByRole('dialog', { name: 'Add Holiday', exact: true });
  await page.getByRole('button', { name: 'Add Holiday', exact: true }).click();
  await expect(dialog).toBeVisible();
  await input(page, 'holiday-name-*').fill(holiday.name);
  await input(page, 'date-*').fill(holiday.date);
  await dialog.locator('select').selectOption({ label: holiday.type });
  if (holiday.description) {
    await dialog.locator('input[id="description"]').fill(holiday.description);
  }
  await dialog.getByRole('button', { name: 'Add Holiday', exact: true }).click();
  await expect(dialog).toBeHidden();
}

/** The holiday's row in the calendar's table. */
export function holidayRow(page: Page, name: string) {
  return page.locator('tbody tr', { hasText: name });
}
