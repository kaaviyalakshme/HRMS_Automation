import { test as base, expect, Page } from '@playwright/test';
import { USERS, UserName } from '@data/leave/leave';
import { LoginPage } from '@pages/login/LoginPage';
import { DashboardPage } from '@pages/dashboard/DashboardPage';
import { LocationsPage } from '@pages/employees/location/LocationsPage';
import { DesignationsPage } from '@pages/employees/designation/DesignationsPage';
import { DepartmentsPage } from '@pages/employees/department/DepartmentsPage';
import { EmployeesPage } from '@pages/employees/employee/EmployeesPage';
import { EmployeeDetailsPage } from '@pages/employees/employee/EmployeeDetailsPage';
import { HolidayCalendarsPage } from '@pages/holidays/HolidayCalendarsPage';
import { HolidayCalendarDetailsPage } from '@pages/holidays/HolidayCalendarDetailsPage';
import { OnboardingDashboardPage } from '@pages/onboarding/OnboardingDashboardPage';
import { OnboardingTemplatesPage } from '@pages/onboarding/OnboardingTemplatesPage';
import { OffboardingDashboardPage } from '@pages/offboarding/OffboardingDashboardPage';
import { OffboardingTemplatesPage } from '@pages/offboarding/OffboardingTemplatesPage';
import { AssetsPage } from '@pages/assets/AssetsPage';
import { SalaryComponentsPage } from '@pages/compensation/SalaryComponentsPage';
import { CtcTemplatesPage } from '@pages/compensation/CtcTemplatesPage';
import { ShiftsPage } from '@pages/attendance/ShiftsPage';
import { PayGroupsPage } from '@pages/payroll/PayGroupsPage';
import { PayrollRunsPage } from '@pages/payroll/PayrollRunsPage';
import { PayrollRunDetailsPage } from '@pages/payroll/PayrollRunDetailsPage';
import { MyLeavesPage } from '@pages/leave/MyLeavesPage';
import { LeaveRequestsPage } from '@pages/leave/LeaveRequestsPage';

/** Every page object, ready to use in a test: test('...', async ({ locationsPage }) => { ... }) */
type PageObjects = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  locationsPage: LocationsPage;
  designationsPage: DesignationsPage;
  departmentsPage: DepartmentsPage;
  employeesPage: EmployeesPage;
  employeeDetailsPage: EmployeeDetailsPage;
  holidayCalendarsPage: HolidayCalendarsPage;
  holidayCalendarDetailsPage: HolidayCalendarDetailsPage;
  onboardingDashboardPage: OnboardingDashboardPage;
  onboardingTemplatesPage: OnboardingTemplatesPage;
  offboardingDashboardPage: OffboardingDashboardPage;
  offboardingTemplatesPage: OffboardingTemplatesPage;
  assetsPage: AssetsPage;
  salaryComponentsPage: SalaryComponentsPage;
  ctcTemplatesPage: CtcTemplatesPage;
  shiftsPage: ShiftsPage;
  payGroupsPage: PayGroupsPage;
  payrollRunsPage: PayrollRunsPage;
  payrollRunDetailsPage: PayrollRunDetailsPage;
  myLeavesPage: MyLeavesPage;
  leaveRequestsPage: LeaveRequestsPage;
};

type MyFixtures = PageObjects & {
  /** loginAs('manager') opens a new browser window and logs that person in. */
  loginAs: (user: UserName) => Promise<Page>;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  locationsPage: async ({ page }, use) => use(new LocationsPage(page)),
  designationsPage: async ({ page }, use) => use(new DesignationsPage(page)),
  departmentsPage: async ({ page }, use) => use(new DepartmentsPage(page)),
  employeesPage: async ({ page }, use) => use(new EmployeesPage(page)),
  employeeDetailsPage: async ({ page }, use) => use(new EmployeeDetailsPage(page)),
  holidayCalendarsPage: async ({ page }, use) => use(new HolidayCalendarsPage(page)),
  holidayCalendarDetailsPage: async ({ page }, use) => use(new HolidayCalendarDetailsPage(page)),
  onboardingDashboardPage: async ({ page }, use) => use(new OnboardingDashboardPage(page)),
  onboardingTemplatesPage: async ({ page }, use) => use(new OnboardingTemplatesPage(page)),
  offboardingDashboardPage: async ({ page }, use) => use(new OffboardingDashboardPage(page)),
  offboardingTemplatesPage: async ({ page }, use) => use(new OffboardingTemplatesPage(page)),
  assetsPage: async ({ page }, use) => use(new AssetsPage(page)),
  salaryComponentsPage: async ({ page }, use) => use(new SalaryComponentsPage(page)),
  ctcTemplatesPage: async ({ page }, use) => use(new CtcTemplatesPage(page)),
  shiftsPage: async ({ page }, use) => use(new ShiftsPage(page)),
  payGroupsPage: async ({ page }, use) => use(new PayGroupsPage(page)),
  payrollRunsPage: async ({ page }, use) => use(new PayrollRunsPage(page)),
  payrollRunDetailsPage: async ({ page }, use) => use(new PayrollRunDetailsPage(page)),
  myLeavesPage: async ({ page }, use) => use(new MyLeavesPage(page)),
  leaveRequestsPage: async ({ page }, use) => use(new LeaveRequestsPage(page)),

  loginAs: async ({ browser, baseURL }, use) => {
    const openWindows: Page[] = [];

    // This is what happens each time a test calls loginAs('name').
    async function loginAs(user: UserName) {
      // A new window has its own login, so several people can be logged in at the same time.
      // Start logged out: without this the window would reuse the saved admin session.
      const context = await browser.newContext({
        baseURL,
        storageState: { cookies: [], origins: [] },
      });
      const page = await context.newPage();
      openWindows.push(page);

      const loginPage = new LoginPage(page);
      await loginPage.skipTourWhenShown();
      await loginPage.login(USERS[user].email, USERS[user].password);
      await new DashboardPage(page).expectLoaded(30_000);
      return page;
    }

    await use(loginAs);

    // The test has finished (passed or failed): close every window it opened.
    for (const page of openWindows) {
      await page.context().close();
    }
  },
});

export { expect };
