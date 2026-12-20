import { test as base, expect, Page } from '@playwright/test';
import { USERS, UserName } from '@data/users';
import { login } from '@utils/auth';

type MyFixtures = {
  loginAs: (user: UserName) => Promise<Page>;
};

// Our own "test", with one extra tool for the tests to use:
// loginAs('kishore') opens a new browser window and logs that person in.
export const test = base.extend<MyFixtures>({
  loginAs: async ({ browser, baseURL }, use) => {
    const openWindows: Page[] = [];

    // This is what happens each time a test calls loginAs('name').
    async function loginAs(user: UserName) {
      // A new window has its own login, so several people can be logged in at the same time.
      const page = await browser.newPage({ baseURL });
      openWindows.push(page);

      // If the welcome tour appears at any time, click "Skip Tour".
      await page.addLocatorHandler(page.getByRole('button', { name: 'Skip Tour' }), async (button) => {
        await button.click();
      });

      // Log in and wait until the Dashboard is shown.
      await login(page, USERS[user].email, USERS[user].password);
      await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible({ timeout: 30000 });
      return page;
    }

    // Run the test and give it loginAs.
    await use(loginAs);

    // The test has finished (passed or failed): close every window it opened.
    for (const page of openWindows) {
      await page.context().close();
    }
  },
});

export { expect };
