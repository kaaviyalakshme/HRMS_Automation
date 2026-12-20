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
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: SLOWMO ? 1 : process.env.CI ? 2 : undefined,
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
    {
      name: 'chromium',
      testIgnore: /leaveApproval\.spec\.ts/, // runs in the 'leave' project below
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/admin.json' },
      dependencies: ['setup'],
    },
    // Leave workflow: each user logs in via the form inside the test (loginAs),
    // so no admin login (setup) and no saved session are needed.
    {
      name: 'leave',
      testMatch: /leaveApproval\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    // Enable later for cross-browser runs:
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit',  use: { ...devices['Desktop Safari'] } },
  ],
});
