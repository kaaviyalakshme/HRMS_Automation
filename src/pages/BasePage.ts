import { Locator, Page, expect } from '@playwright/test';
import { SideMenu } from '@components/SideMenu';

/**
 * Parent of every page object. Holds the helpers that all HRMS screens share,
 * so each page class only describes its own screen.
 */
export abstract class BasePage {
  /** The left-hand navigation menu. */
  protected readonly menu: SideMenu;

  constructor(protected readonly page: Page) {
    this.menu = new SideMenu(page);
  }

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
