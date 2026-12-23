import { HolidayCalendarData } from '@pages/holidays/holidayCalendarsPage';
import { HolidayData } from '@pages/holidays/holidayCalendarDetailsPage';
import { uniqueSuffix } from '@utils/helpers';

// Next year's calendar, with a unique name so reruns don't hit "already exists".
const year = new Date().getFullYear() + 1;

export const holidayCalendar: HolidayCalendarData = {
  name: `Automation Holidays ${uniqueSuffix()}`,
  year,
  description: 'Created by automation',
};

/** Added inside the calendar above (the date must be in the calendar's year). */
export const holiday: HolidayData = {
  name: 'Republic Day',
  date: `${year}-01-26`,
  type: 'National',
  description: 'National holiday',
};
