import { Locator, Page, expect } from '@playwright/test';

// Small helpers that every HRMS screen uses.

/** Waits until the page shows this heading, e.g. <h1>Locations</h1>. */
export async function expectHeading(page: Page, name: string, level = 1) {
  await expect(page.getByRole('heading', { level: level, name: name })).toBeVisible();
}

/**
 * Closes the app's guided tour whenever it pops up, at any time during the test.
 * The tour sometimes shows only a dark overlay (no tooltip), which blocks clicks on the page.
 */
export async function skipTourWhenShown(page: Page) {
  const skipTourButton = page.getByRole('button', { name: 'Skip Tour' });
  await page.addLocatorHandler(skipTourButton, async () => {
    await skipTourButton.click();
  });

  const tourOverlay = page.locator('.react-joyride__overlay');
  await page.addLocatorHandler(tourOverlay, async () => {
    const tourCloseButton = page
      .locator('button[data-action="skip"], button[data-action="close"]')
      .first();
    if (await tourCloseButton.isVisible()) {
      await tourCloseButton.click();
    } else {
      // no tooltip shown: clicking the dark overlay closes the tour
      await tourOverlay.click({ position: { x: 5, y: 5 } });
    }
  });
}

/**
 * Left menu: opens a page inside a section, e.g. openMenu(page, 'Employees', 'Locations').
 * The section is opened first only if it is closed.
 */
export async function openMenu(page: Page, section: string, linkName: string) {
  const link = page.getByRole('link', { name: linkName, exact: true });

  // A link inside a closed section still counts as "visible", so try a test click first.
  let linkIsClickable = true;
  try {
    await link.click({ trial: true, timeout: 2000 });
  } catch {
    linkIsClickable = false;
  }

  if (!linkIsClickable) {
    if (section === 'Employees') {
      await page.locator('a[href="/employees"]', { hasText: /^Employees$/ }).click();
    } else if (section === 'Compensation') {
      await page.locator('a[href="/payroll/payslips"]', { hasText: /^Compensation$/ }).click();
    } else if (section === 'Payroll') {
      await page.locator('a[href="/payroll/runs"]', { hasText: /^Payroll$/ }).click();
    } else if (section === 'Attendance') {
      await page.getByRole('link', { name: 'Attendance Expand Attendance', exact: true }).click();
    }
  }
  await link.click();
}

/** Left menu: opens a page that has no sub-menu, e.g. openMenuLink(page, 'Holidays'). */
export async function openMenuLink(page: Page, linkName: string) {
  await page.getByRole('link', { name: linkName, exact: true }).click();
}

/** A text box by its id. The HRMS form fields use ids such as "location-name-*". */
export function input(page: Page, id: string) {
  return page.locator('input[id="' + id + '"]');
}

/** A dropdown by its id. */
export function select(page: Page, id: string) {
  return page.locator('select[id="' + id + '"]');
}

/** Opens a dropdown, types the start of a choice (e.g. "Re" for "Regional") and presses Enter. */
export async function chooseByTyping(page: Page, dropdown: Locator, text: string) {
  await dropdown.click();
  await page.keyboard.type(text);
  await page.keyboard.press('Enter');
}

/** Picks the first choice that contains this text, e.g. "Salem 123" picks "Salem 123 (Salem)". */
export async function selectOptionContaining(dropdown: Locator, text: string) {
  const value = await dropdown.locator('option', { hasText: text }).first().getAttribute('value');
  await dropdown.selectOption(value || '');
}
