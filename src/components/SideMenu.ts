import { Locator, Page } from '@playwright/test';

export type MenuSection = 'Employees' | 'Compensation' | 'Payroll' | 'Attendance';

/** The left-hand navigation menu, shared by every page. */
export class SideMenu {
  constructor(private readonly page: Page) {}

  /** The top-level menu entry that expands a section. */
  private section(name: MenuSection): Locator {
    switch (name) {
      case 'Employees':
        return this.page.locator('a[href="/employees"]', { hasText: /^Employees$/ });
      case 'Compensation':
        return this.page.locator('a[href="/payroll/payslips"]', { hasText: /^Compensation$/ });
      case 'Payroll':
        return this.page.locator('a[href="/payroll/runs"]', { hasText: /^Payroll$/ });
      case 'Attendance':
        return this.page.getByRole('link', { name: 'Attendance Expand Attendance', exact: true });
    }
  }

  /** Opens a sub-page, e.g. open('Employees', 'Locations'). Expands the section only if it is collapsed. */
  async open(section: MenuSection, linkName: string) {
    const link = this.page.getByRole('link', { name: linkName, exact: true });
    // A link inside a collapsed section still counts as "visible", so do a trial click instead.
    const clickable = await link.click({ trial: true, timeout: 2000 }).then(
      () => true,
      () => false,
    );
    if (!clickable) {
      await this.section(section).click();
    }
    await link.click();
  }
}
