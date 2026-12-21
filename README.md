# HRMS Automation

Playwright + TypeScript UI tests for the HRMS app, using the **Page Object Model**.

## Folders

```
src/
  pages/            One class per screen, in a folder per module: <module>/<Screen>Page.ts (BasePage = shared helpers)
  fixtures/test.ts  Gives every test its page objects, plus loginAs() for the leave flow
  utils/helpers.ts  Small helpers (unique names, random numbers, dates)
test-data/          The values the tests type in: <module>/<module>.ts, same module folders as tests/
tests/
  setup/            Logs in once as admin and saves the session
  test.list.ts      RUN ORDER: lists the modules in the app's menu order (the file Playwright runs)
  login/  employees/  holidays/  onboarding/  offboarding/  assets/  leave/  attendance/  payroll/  compensation/
```

## Naming

| What | Format | Example |
|---|---|---|
| Module folder (same name in `tests/`, `src/pages/`, `test-data/`) | lowercase, the app's menu name | `onboarding/` |
| Test file | kebab-case `<action>-<thing>.spec.ts` | `tests/onboarding/onboarding-template.spec.ts` |
| Page class | PascalCase `<Screen>Page.ts` | `src/pages/onboarding/OnboardingTemplatesPage.ts` |
| Test data | `<module>/<module>.ts` | `test-data/onboarding/onboarding.ts` |
| Test title | `TC_0NN <What it does>` | `TC_012 Create onboarding template` |

## Test cases (run in this order)

| Module | Test cases |
|---|---|
| Login | TC_001 valid login · TC_002–TC_004 wrong password, unregistered email, empty fields |
| Employees | TC_005 location → TC_006 designation → TC_007 department → TC_008 employee |
| Holidays | TC_009 add calendar → TC_010 add holiday in it |
| Onboarding | TC_011 create onboarding checklist · TC_012 create onboarding template |
| Offboarding | TC_013 initiate offboarding · TC_014 create offboarding template |
| Assets | TC_015 add asset |
| Leave | TC_016 employee requests → TC_017 manager approves → TC_018 HR approves → TC_019 employee sees Approved |
| Attendance | TC_020 add shift · TC_021 assign shift |
| Payroll | TC_022 pay group · TC_023 payroll run · TC_024 process run · TC_025 release payslips |
| Compensation | TC_026 salary component · TC_027 CTC template · TC_028 assign CTC |

Logins: every test uses the admin login from `.env.qa`, except the leave flow, which uses the
employee, manager and HR logins in `test-data/leave/leave.ts`.

## Run

```bash
npm install
npx playwright install

npm test                     # everything, one at a time
npm run test:headed          # with the browser visible
npm run test:employees       # one module (login, employees, holidays, onboarding, offboarding, assets, leave, attendance, payroll, compensation)
npm run test:tc TC_010       # one test case
npm run report               # open the last report
```

Add `-- --headed` to any command to watch it, e.g. `npm run test:leave -- --headed`.

## Adding a test

1. Put the screen's locators and actions in a page class under `src/pages/` (extend `BasePage`) and add it to `src/fixtures/test.ts`.
2. Put the values in `test-data/<module>/<module>.ts`.
3. Write the test in `tests/<module>/<action>-<thing>.spec.ts` as `export function xxxTests() { test('TC_0NN ...', ...) }`, and call it in `tests/test.list.ts`.
