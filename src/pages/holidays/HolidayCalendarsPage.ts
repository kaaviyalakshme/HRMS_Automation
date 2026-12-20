import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';

export type HolidayCalendarData = {
  name: string;
  year: number;
  description?: string;
};

/** People → Holidays (the list of holiday calendars) */
export class HolidayCalendarsPage extends BasePage {
  readonly addCalendarDialog = this.page.getByRole('dialog', { name: 'Add Holiday Calendar' });
  readonly searchBox = this.page.getByPlaceholder('Search calendars...');
  /** The year filter next to the search box (its first choice is "All Years"). */
  readonly yearFilter = this.page.locator('select').filter({ hasText: 'All Years' });

  async openFromMenu() {
    await this.openMenuLink('Holidays');
    await this.expectHeading('Holiday Calendars');
  }

  /** Add Calendar → Calendar Name, Year → Create Calendar. */
  async addCalendar(calendar: HolidayCalendarData) {
    await this.page.getByRole('button', { name: 'Add Calendar' }).click();
    await expect(this.addCalendarDialog).toBeVisible();
    await this.input('calendar-name-*').fill(calendar.name);
    await this.input('year-*').fill(String(calendar.year));
    if (calendar.description) {
      await this.addCalendarDialog.locator('input[id="description"]').fill(calendar.description);
    }

    // Listen for the server's answer, then click Create Calendar. If it refuses, stop and show why.
    const answerReceived = this.page.waitForResponse(
      (r) => r.url().includes('/holiday-calendars') && r.request().method() === 'POST',
    );
    await this.addCalendarDialog.getByRole('button', { name: 'Create Calendar' }).click();
    const answer = await answerReceived;
    if (!answer.ok()) {
      throw new Error(`Holiday calendar not created (${answer.status()}): ${await answer.text()}`);
    }
    await expect(this.addCalendarDialog).toBeHidden();
  }

  /** The calendar's row in the table. */
  calendarRow(name: string) {
    return this.page.locator('tbody tr', { hasText: name });
  }

  /** Finds the calendar (any year) and clicks it to open its holidays. */
  async openCalendar(name: string) {
    await this.yearFilter.selectOption({ label: 'All Years' });
    await this.searchBox.fill(name);
    await expect(this.calendarRow(name).first()).toBeVisible();
    await this.calendarRow(name).first().click();
  }
}
