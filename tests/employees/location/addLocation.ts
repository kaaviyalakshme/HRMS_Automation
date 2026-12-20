import { test } from '@fixtures/test';
import { employeeSetup } from '@data/employees';

export function addLocationTests() {
  test('TC_005 Add location', async ({ page, dashboardPage, locationsPage }) => {
    await dashboardPage.open();
    await locationsPage.openFromMenu();
    await locationsPage.add(employeeSetup.location);
    await locationsPage.expectSaved();

    // In slow mode, hold the result on screen so any success/error message can be read
    if (Number(process.env.SLOWMO)) {
      await page.waitForTimeout(1500);
      await page.screenshot({ path: 'test-results/addLocation-result.png', fullPage: true });
      await page.waitForTimeout(8000);
    }
  });
}
