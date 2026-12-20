import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';

export type HolidayType = 'National' | 'Regional' | 'Restricted' | 'Company';

export type HolidayData = {
  name: string;
  /** YYYY-MM-DD, must be in the calendar's year */
  date: string;
  type: HolidayType;
  description?: string;
};

/** One holiday calendar (opened from the Holidays list): its holidays and the Add Holiday form. */
export class HolidayCalendarDetailsPage extends BasePage {
  readonly addHolidayDialog = this.page.getByRole('dialog', { name: 'Add Holiday', exact: true });

  async expectOpened(calendarName: string) {
    await this.expectHeading(calendarName);
  }

  /** Add Holiday → Holiday Name, Date, Type, Description → Add Holiday. */
  async addHoliday(holiday: HolidayData) {
    await this.page.getByRole('button', { name: 'Add Holiday', exact: true }).click();
    await expect(this.addHolidayDialog).toBeVisible();
    await this.input('holiday-name-*').fill(holiday.name);
    await this.input('date-*').fill(holiday.date);
    await this.addHolidayDialog.locator('select').selectOption({ label: holiday.type });
    if (holiday.description) {
      await this.addHolidayDialog.locator('input[id="description"]').fill(holiday.description);
    }

    const answerReceived = this.page.waitForResponse(
      (r) => r.url().includes('/holidays') && r.request().method() === 'POST',
    );
    await this.addHolidayDialog.getByRole('button', { name: 'Add Holiday', exact: true }).click();
    const answer = await answerReceived;
    if (!answer.ok()) {
      throw new Error(`Holiday not added (${answer.status()}): ${await answer.text()}`);
    }
    await expect(this.addHolidayDialog).toBeHidden();
  }

  /** The holiday's row in the calendar's table. */
  holidayRow(name: string) {
    return this.page.locator('tbody tr', { hasText: name });
  }
}
