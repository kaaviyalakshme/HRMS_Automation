import { test, expect, Page } from '@playwright/test';
import { login } from '@utils/auth';
import { uniqueSuffix, randomNumber } from '@utils/helpers';

// Flow: Login -> Location -> Designation -> Department -> Employee, all in ONE browser window
// with a single login that stays signed in until the end.
// Run with --no-deps so auth.setup.ts doesn't log in a second time:
//   npm run test:flow        (headed: npm run test:flow:headed)
// All tests share ONE browser page and run in order; if one step fails, the rest are skipped.
test.describe.configure({ mode: 'serial' });

let page: Page;

// Unique names/codes so reruns don't hit "already exists", and so later steps
// pick exactly the records created earlier in this run.
const id = uniqueSuffix();
const locationName = `Salem ${id}`;
const designationName = `Full Stack Developer ${id}`;
const departmentName = `IT ${id}`;

/** Opens a page under the Employees menu (expands the menu only if it's collapsed). */
async function openEmployeesSubPage(linkName: string, heading = linkName) {
  const link = page.getByRole('link', { name: linkName, exact: true });
  // A collapsed submenu link still counts as "visible", so do a trial click instead
  const clickable = await link
    .click({ trial: true, timeout: 2000 })
    .then(() => true)
    .catch(() => false);
  if (!clickable) {
    await page.locator('a[href="/employees"]', { hasText: /^Employees$/ }).click();
  }
  await link.click();
  await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
}

/** Selects the dropdown option whose text contains `text` (e.g. "Salem 123 (Salem)"). */
async function selectOptionContaining(select: string, text: string) {
  const option = page.locator(`${select} option`, { hasText: text }).first();
  const value = await option.getAttribute('value');
  await page.locator(select).selectOption(value!);
}

test.beforeAll(async ({ browser }) => {
  // Start logged out and log in ONCE, here, in the same window the whole flow uses
  const context = await browser.newContext({
    baseURL: process.env.BASE_URL,
    storageState: { cookies: [], origins: [] },
  });
  page = await context.newPage();

  await login(page);

  // Verify Dashboard
  await expect(page.locator('header').getByText('Dashboard', { exact: true })).toBeVisible();
  // Close the welcome pop-up if it appears
  await page.getByRole('button', { name: 'Close' }).click({ timeout: 5000 }).catch(() => {});
});

test.afterAll(async () => {
  await page.context().close();
});

test('Add location', async () => {
  await openEmployeesSubPage('Locations');
  await page.getByRole('button', { name: 'Add Location' }).click();

  await page.locator('input[id="location-name-*"]').fill(locationName);
  await page.locator('input[id="location-code-*"]').fill(`SA${id}`);
  await page.locator('input[id="address-line-1"]').fill('No.1,ABC main Road');
  await page.locator('input[id="city-*"]').fill('Salem');
  await page.locator('select[id="state-code-(pt/lwf)-*"]').click();
  await page.keyboard.type('Tamilnadu');
  await page.keyboard.press('Enter');
  await page.locator('input[id="pincode"]').fill('636001');
  await page.locator('input[id="country"]').fill('IN');
  await page.locator('select[id="location-type"]').click();
  await page.keyboard.type('Re');
  await page.keyboard.press('Enter');
  await page.locator('input[id="timezone"]').fill('Asia/Kolkata');
  await page.locator('input[id="geo-fence-radius-(m)"]').fill('500');
  await page.locator('input[id="default-shift-start"]').fill('10:00');
  await page.locator('input[id="default-shift-end"]').fill('17:00');
  await page.getByRole('checkbox', { name: 'Is Headquarters' }).check();
  await page.getByRole('button', { name: 'Create Location' }).click();

  // Form closes only when the location was saved
  await expect(page.getByRole('button', { name: 'Create Location' })).toBeHidden();
});

test('Add designation', async () => {
  await openEmployeesSubPage('Designations');
  await page.getByRole('button', { name: 'Add Designation' }).click();

  await page.locator('input[id="name-*"]').fill(designationName);
  await page.locator('input[id="code-*"]').fill(`FS-${id}`);
  await page.locator('input[id="grade"]').fill('L4');
  await page.locator('input[id="level"]').fill('4');
  await page.locator('input[id="description"]').fill('Full stack developer responsible for developing software');
  await page.getByRole('button', { name: 'Create Designation' }).click();

  await expect(page.getByRole('button', { name: 'Create Designation' })).toBeHidden();
});

test('Add department', async () => {
  await openEmployeesSubPage('Departments');
  await page.getByRole('button', { name: 'Add Department' }).click();

  await page.locator('input[id="department-name-*"]').fill(departmentName);
  await page.locator('input[id="department-code-*"]').fill(`IT-${id}`);
  // Link the department to the location created above
  await selectOptionContaining('select[id="location"]', locationName);
  await page.locator('input[id="description"]').fill('Developing software');
  await page.getByRole('button', { name: 'Create Department' }).click();

  await expect(page.getByRole('button', { name: 'Create Department' })).toBeHidden();
});

test('Add employee', async () => {
  await openEmployeesSubPage('All Employees', 'Employees');
  await page.getByRole('button', { name: 'Add Employee' }).click();

  await page.locator('input[id="first-name-*"]').fill('Kaaviya');
  await page.getByLabel('Last Name *').fill('K');
  await page.locator('input[id="official-email-*"]').fill(`kaaviya.${id}@gmail.com`);
  await page.locator('input[type="tel"]').fill(`7${randomNumber(100000000, 999999999)}`);
  await page.locator('input[id="date-of-birth-*"]').fill('2005-01-01');
  await page.locator('select[id="gender-*"]').click();
  await page.keyboard.type('Ma');
  await page.keyboard.press('Enter');
  await page.locator('input[id="date-of-joining-*"]').fill('2027-01-01');
  // Use the department and designation created above
  await page.locator('select[id="department-*"]').selectOption(departmentName);
  await page.getByLabel('Designation *').selectOption(designationName);
  await page.getByRole('button', { name: 'Create Employee' }).click();

  await expect(page.getByRole('button', { name: 'Create Employee' })).toBeHidden();
});
