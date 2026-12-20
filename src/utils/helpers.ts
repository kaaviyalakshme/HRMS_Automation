/** Short unique string so repeated runs don't hit "already exists" errors. */
export const uniqueSuffix = () =>
  `${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 100)}`;

export const randomNumber = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

/** Formats a date as YYYY-MM-DD. */
export const formatDate = (date: Date = new Date()) => date.toISOString().slice(0, 10);

/** Returns a date offset by the given number of days from today. */
export const daysFromToday = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
};

// Pick a random weekday between today and 31 December, skipping the days in "daysToSkip".
// The answer is written as YYYY-MM-DD, e.g. '2026-12-15'.
export function weekdayBeforeYearEnd(daysToSkip: string[] = []) {
  const freeDays: string[] = [];
  const day = new Date(); // start from today
  const thisYear = day.getFullYear();

  while (day.getFullYear() === thisYear) {
    const dayText = toYYYYMMDD(day);
    const isWeekend = day.getDay() === 0 || day.getDay() === 6; // 0 = Sunday, 6 = Saturday
    if (!isWeekend && !daysToSkip.includes(dayText)) {
      freeDays.push(dayText);
    }
    day.setDate(day.getDate() + 1); // move to the next day
  }

  if (freeDays.length === 0) {
    throw new Error('No free weekday left before 31 December');
  }
  return freeDays[randomNumber(0, freeDays.length - 1)];
}

// A date written as YYYY-MM-DD, e.g. '2026-12-05'.
function toYYYYMMDD(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0'); // January is 0, so add 1
  const dayOfMonth = String(date.getDate()).padStart(2, '0');
  return date.getFullYear() + '-' + month + '-' + dayOfMonth;
}
