import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import {
  openHolidayCalendarsPage,
  addHolidayCalendar,
  searchHolidayCalendar,
  holidayCalendarRow,
} from '@pages/holidays/HolidayCalendarsPage';
import { holidayCalendar } from '@data/holidays/holidays';

export function addHolidayCalendarTests() {
  test('TC_009 Add holiday calendar', async ({ page }) => {
    await openDashboard(page);
    await openHolidayCalendarsPage(page);
    await addHolidayCalendar(page, holidayCalendar);

    // The new calendar is listed with its year
    await searchHolidayCalendar(page, holidayCalendar.name);
    await expect(holidayCalendarRow(page, holidayCalendar.name)).toContainText(
      String(holidayCalendar.year),
    );
  });
}
