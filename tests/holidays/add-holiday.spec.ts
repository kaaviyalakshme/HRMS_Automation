import { test, expect } from '@fixtures/test';
import { holiday, holidayCalendar } from '@data/holidays/holidays';

export function addHolidayTests() {
  // Opens the calendar created in TC_009 and adds one holiday to it.
  test('TC_010 Add holiday to the calendar', async ({
    dashboardPage,
    holidayCalendarsPage,
    holidayCalendarDetailsPage,
  }) => {
    await dashboardPage.open();
    await holidayCalendarsPage.openFromMenu();
    await holidayCalendarsPage.openCalendar(holidayCalendar.name);
    await holidayCalendarDetailsPage.expectOpened(holidayCalendar.name);

    await holidayCalendarDetailsPage.addHoliday(holiday);
    await expect(holidayCalendarDetailsPage.holidayRow(holiday.name)).toBeVisible();
  });
}
