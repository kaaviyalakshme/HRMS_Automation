# HRMS Automation

Playwright + TypeScript UI tests for the HRMS app, using the **Page Object Model**.

## Folders

```
src/
  pages/            One class per screen: its buttons, fields and actions (BasePage = shared helpers)
  fixtures/test.ts  Gives every test its page objects, plus loginAs() for the leave flow
  utils/helpers.ts  Small helpers (unique names, random numbers, dates)
test-data/          The values the tests type in, one file per module
tests/
  setup/            Logs in once as admin and saves the session
  hrms.spec.ts      RUN ORDER: lists the modules in the app's menu order
  login/  employees/  holidays/  leave/  attendance/  payroll/  compensation/
```

## Test cases (run in this order)

| Module | Test cases |
|---|---|
| Login | TC_001 valid login · TC_002–TC_004 wrong password, unregistered email, empty fields |
| Employees | TC_005 location → TC_006 designation → TC_007 department → TC_008 employee |
| Holidays | TC_009 add calendar → TC_010 add holiday in it |
| Leave | TC_011 employee requests → TC_012 manager approves → TC_013 HR approves → TC_014 employee sees Approved |
| Attendance | TC_015 add shift · TC_016 assign shift |
| Payroll | TC_017 pay group · TC_018 payroll run · TC_019 process run · TC_020 release payslips |
| Compensation | TC_021 salary component · TC_022 CTC template · TC_023 assign CTC |

Logins: every test uses the admin login from `.env.qa`, except the leave flow, which uses the
employee, manager and HR logins in `test-data/users.ts`.

## Run

```bash
npm install
npx playwright install

npm test                     # everything, one at a time
npm run test:headed          # with the browser visible
npm run test:employees       # one module (login, employees, holidays, leave, attendance, payroll, compensation)
npm run test:tc TC_010       # one test case
npm run report               # open the last report
```

Add `-- --headed` to any command to watch it, e.g. `npm run test:leave -- --headed`.

## Adding a test

1. Put the screen's locators and actions in a page class under `src/pages/` (extend `BasePage`) and add it to `src/fixtures/test.ts`.
2. Put the values in `test-data/`.
3. Write the test as `export function xxxTests() { test('TC_0NN ...', ...) }` in its module folder, and call it in `tests/hrms.spec.ts`.
