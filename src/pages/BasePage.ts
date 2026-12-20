import { Locator, Page, expect } from '@playwright/test';

/** The left-menu sections that open a sub-menu, and the entry that expands each one. */
type MenuSection = 'Employees' | 'Compensation' | 'Payroll' | 'Attendance';

/**
 * Parent of every page object. Holds the helpers that all HRMS screens share,
 * so each page class only describes its own screen.
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /** A page heading, e.g. <h1>Locations</h1>. */
  heading(name: string, level = 1): Locator {
    return this.page.getByRole('heading', { level, name });
  }

  /** Waits until the heading is shown. */
  async expectHeading(name: string, level = 1) {
    await expect(this.heading(name, level)).toBeVisible();
  }

  /** Clicks "Skip Tour" whenever the welcome tour appears, at any time during the test. */
  async skipTourWhenShown() {
    await this.page.addLocatorHandler(
      this.page.getByRole('button', { name: 'Skip Tour' }),
      async (button) => {
        await button.click();
      },
    );
  }

  /** Left menu: opens a page inside a section, e.g. openMenu('Employees', 'Locations'). Expands the section only if needed. */
  protected async openMenu(section: MenuSection, linkName: string) {
    const link = this.page.getByRole('link', { name: linkName, exact: true });
    // A link inside a collapsed section still counts as "visible", so do a trial click instead.
    const clickable = await link.click({ trial: true, timeout: 2000 }).then(
      () => true,
      () => false,
    );
    if (!clickable) {
      const sections = {
        Employees: this.page.locator('a[href="/employees"]', { hasText: /^Employees$/ }),
        Compensation: this.page.locator('a[href="/payroll/payslips"]', {
          hasText: /^Compensation$/,
        }),
        Payroll: this.page.locator('a[href="/payroll/runs"]', { hasText: /^Payroll$/ }),
        Attendance: this.page.getByRole('link', {
          name: 'Attendance Expand Attendance',
          exact: true,
        }),
      };
      await sections[section].click();
    }
    await link.click();
  }

  /** Left menu: opens a page that has no sub-menu, e.g. openMenuLink('Holidays'). */
  protected async openMenuLink(linkName: string) {
    await this.page.getByRole('link', { name: linkName, exact: true }).click();
  }

  /** <input id="..."> — the HRMS form fields use ids such as "location-name-*". */
  protected input(id: string): Locator {
    return this.page.locator(`input[id="${id}"]`);
  }

  /** <select id="...">. */
  protected select(id: string): Locator {
    return this.page.locator(`select[id="${id}"]`);
  }

  /** Opens a dropdown, types the start of an option (e.g. "Re" for "Regional") and presses Enter. */
  protected async chooseByTyping(dropdown: Locator, text: string) {
    await dropdown.click();
    await this.page.keyboard.type(text);
    await this.page.keyboard.press('Enter');
  }

  /** Selects the first option whose text contains `text`, e.g. "Salem 123" matches "Salem 123 (Salem)". */
  protected async selectOptionContaining(dropdown: Locator, text: string) {
    const value = await dropdown.locator('option', { hasText: text }).first().getAttribute('value');
    await dropdown.selectOption(value!);
  }
}
