import { test as baseTest, expect, Page } from '@playwright/test';
import { USERS, UserName } from '@data/leave/leave';
import { login } from '@pages/login/loginPage';
import { expectDashboardLoaded } from '@pages/dashboard/dashboardPage';
import { skipTourWhenShown } from '@pages/common';

// Playwright's normal "test", with two additions:
//  - every page closes the app's guided tour automatically when it pops up
//  - one extra tool for the leave approval flow:
//   const managerWindow = await loginAs('manager');
// opens a new browser window and logs that person in.

type MyFixtures = {
  loginAs: (user: UserName) => Promise<Page>;
};

export const test = baseTest.extend<MyFixtures>({
  page: async ({ page }, use) => {
    await skipTourWhenShown(page);
    await use(page);
  },

  loginAs: async ({ browser, baseURL }, use) => {
    const openWindows: Page[] = [];

    // This runs each time a test calls loginAs('name').
    async function loginAs(user: UserName) {
      // A new, logged-out window, so several people can be logged in at the same time.
      const context = await browser.newContext({
        baseURL: baseURL,
        storageState: { cookies: [], origins: [] },
      });
      const page = await context.newPage();
      openWindows.push(page);

      await skipTourWhenShown(page);
      await login(page, USERS[user].email, USERS[user].password);
      await expectDashboardLoaded(page, 30_000);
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
