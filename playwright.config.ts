import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load .env.<ENV> file — defaults to QA
const ENV = process.env.ENV || 'qa';
dotenv.config({ path: path.resolve(__dirname, `.env.${ENV}`) });

// Visible "watch mode": SLOWMO=<ms> runs headed, one worker, with each action delayed.
// e.g. `npm run test:slow` (500ms) or `cross-env SLOWMO=1000 playwright test`
const SLOWMO = Number(process.env.SLOWMO) || 0;

export default defineConfig({
  testDir: './tests',
  // Run one test at a time in a single browser window: the next test starts only when the previous one finishes.
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  timeout: SLOWMO ? 180_000 : 60_000,
  expect: { timeout: 10_000 },

  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: process.env.BASE_URL,
    headless: !SLOWMO,
    launchOptions: { slowMo: SLOWMO },
    viewport: { width: 1366, height: 768 },
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    // Logs in once and saves the session to playwright/.auth/admin.json
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    // All tests run in ONE project, one at a time, in the order listed in tests/hrms.spec.ts
    // (the app's menu order: Login → Employees → Leave → Attendance → Payroll → Compensation).
    // The leave test logs its three users in through loginAs(), so the saved admin session doesn't affect it.
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/admin.json' },
      dependencies: ['setup'],
    },
    // Enable later for cross-browser runs:
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit',  use: { ...devices['Desktop Safari'] } },
  ],
});
