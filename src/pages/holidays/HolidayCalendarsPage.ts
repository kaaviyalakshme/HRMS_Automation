import { Page, expect } from '@playwright/test';
import { expectHeading, input, openMenuLink } from '../common';

export type HolidayCalendarData = {
  name: string;
  year: number;
  description?: string;
};

// People → Holidays (the list of holiday calendars)

export async function openHolidayCalendarsPage(page: Page) {
  await openMenuLink(page, 'Holidays');
  await expectHeading(page, 'Holiday Calendars');
}

/** Add Calendar → Calendar Name, Year → Create Calendar. */
export async function addHolidayCalendar(page: Page, calendar: HolidayCalendarData) {
  const dialog = page.getByRole('dialog', { name: 'Add Holiday Calendar' });
  await page.getByRole('button', { name: 'Add Calendar' }).click();
  await expect(dialog).toBeVisible();
  await input(page, 'calendar-name-*').fill(calendar.name);
  await input(page, 'year-*').fill(String(calendar.year));
  if (calendar.description) {
    await dialog.locator('input[id="description"]').fill(calendar.description);
  }
  await dialog.getByRole('button', { name: 'Create Calendar' }).click();
  await expect(dialog).toBeHidden();
}

/** Shows calendars of every year and searches for this one. */
export async function searchHolidayCalendar(page: Page, name: string) {
  await page
    .locator('select')
    .filter({ hasText: 'All Years' })
    .selectOption({ label: 'All Years' });
  await page.getByPlaceholder('Search calendars...').fill(name);
}

/** The calendar's row in the table. */
export function holidayCalendarRow(page: Page, name: string) {
  return page.locator('tbody tr', { hasText: name });
}

/** Finds the calendar and clicks it to open its holidays. */
export async function openHolidayCalendar(page: Page, name: string) {
  await searchHolidayCalendar(page, name);
  await expect(holidayCalendarRow(page, name).first()).toBeVisible();
  await holidayCalendarRow(page, name).first().click();
}
