import { test, expect, Page } from '@playwright/test';

// All tests in this file share ONE browser page: start logged in, then keep going
test.describe.configure({ mode: 'serial' });

let page: Page;

test.beforeAll(async ({ browser }) => {
  page = await browser.newPage({ baseURL: process.env.BASE_URL });

  // Already logged in (saved session from auth.setup.ts)
  await page.goto('/');

  //Verify Dashborad
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  // Close the welcome pop-up if it appears
  await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 }).catch(() => {});
});

test.afterAll(async () => {
  await page.close();
});

test('Add location', async () => {
  await page.locator('a[href="/employees"]',{ hasText: /^Employees$/ }).click();
  await page.getByRole('link', { name: 'Locations' , exact: true}).click();
  
  await expect(page.getByRole('heading', { level: 1, name: 'Locations' })).toBeVisible();
  // Click Add Location button
  await page.getByRole('button', { name: 'Add Location' }).click();
  await page.locator('input[id="location-name-*"]').fill('Salem');
  await page.locator('input[id="location-code-*"]').fill('SA001');
  await page.locator('input[id="address-line-1"]').fill('No.1,ABC main Road');
  await page.locator('input[id="city-*"]').fill('Salem');
  const StateDropdown = page.locator('select[id="state-code-(pt/lwf)-*"]');
  await StateDropdown.click();
  await page.keyboard.type('Tamilnadu');
  await page.keyboard.press('Enter');
  await page.locator('input[id="pincode"]').fill('600100');
  await page.locator('input[id="country"]').fill('In');
  const LocationTypeDropdown = page.locator('select[id="location-type"]');
  await LocationTypeDropdown.click();
  await page.keyboard.type('Re');
  await page.keyboard.press('Enter');
  await page.locator('input[id="timezone"]').fill('America/Los_Aneles');
  await page.locator('input[id="geo-fence-radius-(m)"]').fill('500');
  await page.locator('input[id="default-shift-start"]').fill('10:00');
  await page.locator('input[id="default-shift-end"]').fill('17:00');
  await page.getByRole('checkbox', { name: 'Is Headquarters' }).check();
  await page.getByRole('button', { name: 'Create Location' }).click();

  // In slow mode, hold the result on screen so any success/error message can be read
  if (Number(process.env.SLOWMO)) {
    await page.waitForTimeout(1500);
    await page.screenshot({ path: 'test-results/addLocation-result.png', fullPage: true });
    await page.waitForTimeout(8000);
  }
});
