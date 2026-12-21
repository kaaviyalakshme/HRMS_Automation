import { test, expect } from '@fixtures/test';
import { holidayCalendar } from '@data/holidays/holidays';

export function addHolidayCalendarTests() {
  test('TC_009 Add holiday calendar', async ({ dashboardPage, holidayCalendarsPage }) => {
    await dashboardPage.open();
    await holidayCalendarsPage.openFromMenu();
    await holidayCalendarsPage.addCalendar(holidayCalendar);

    // The new calendar is listed
    await holidayCalendarsPage.yearFilter.selectOption({ label: 'All Years' });
    await holidayCalendarsPage.searchBox.fill(holidayCalendar.name);
    await expect(holidayCalendarsPage.calendarRow(holidayCalendar.name)).toContainText(
      String(holidayCalendar.year),
    );
  });
}
