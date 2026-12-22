/** A short unique number, so repeated runs don't hit "already exists" errors. */
export function uniqueSuffix() {
  const time = Date.now().toString().slice(-6); // last 6 digits of the current time
  const random = Math.floor(Math.random() * 100); // 0 - 99
  return time + random;
}

/** Random lowercase letters, e.g. randomLetters(5) gives "kqzta" (for names that may not contain numbers). */
export function randomLetters(count: number) {
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < count; i++) {
    result += letters[Math.floor(Math.random() * letters.length)];
  }
  return result;
}

/** A random whole number between min and max (both included). */
export function randomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Pick a random weekday in the next 60 days, skipping the days in "daysToSkip".
// The answer is written as YYYY-MM-DD, e.g. '2026-12-15'.
export function freeWeekdaySoon(daysToSkip: string[] = []) {
  const freeDays: string[] = [];
  const day = new Date(); // start from tomorrow
  day.setDate(day.getDate() + 1);

  for (let count = 0; count < 60; count++) {
    const dayText = toYYYYMMDD(day);
    const isWeekend = day.getDay() === 0 || day.getDay() === 6; // 0 = Sunday, 6 = Saturday
    if (!isWeekend && !daysToSkip.includes(dayText)) {
      freeDays.push(dayText);
    }
    day.setDate(day.getDate() + 1); // move to the next day
  }

  if (freeDays.length === 0) {
    throw new Error('No free weekday in the next 60 days');
  }
  return freeDays[randomNumber(0, freeDays.length - 1)];
}

// A date written as YYYY-MM-DD, e.g. '2026-12-05'.
function toYYYYMMDD(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0'); // January is 0, so add 1
  const dayOfMonth = String(date.getDate()).padStart(2, '0');
  return date.getFullYear() + '-' + month + '-' + dayOfMonth;
}
