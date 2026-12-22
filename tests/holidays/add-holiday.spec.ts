import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import {
  openHolidayCalendarsPage,
  openHolidayCalendar,
} from '@pages/holidays/HolidayCalendarsPage';
import {
  expectHolidayCalendarOpened,
  addHoliday,
  holidayRow,
} from '@pages/holidays/HolidayCalendarDetailsPage';
import { holiday, holidayCalendar } from '@data/holidays/holidays';

export function addHolidayTests() {
  // Opens the calendar created in TC_009 and adds one holiday to it.
  test('TC_010 Add holiday to the calendar', async ({ page }) => {
    await openDashboard(page);
    await openHolidayCalendarsPage(page);
    await openHolidayCalendar(page, holidayCalendar.name);
    await expectHolidayCalendarOpened(page, holidayCalendar.name);

    await addHoliday(page, holiday);
    await expect(holidayRow(page, holiday.name)).toBeVisible();
  });
}
