# HRMS Automation

Playwright + TypeScript UI tests for the HRMS app, using the **Page Object Model**.

## Folders

```
src/
  pages/            One file per screen, in a folder per module: plain functions such as
                    openLocationsPage(page), addLocation(page, data) (common.ts = shared helpers)
  fixtures/test.ts  Playwright's test, plus loginAs() for the leave flow
  utils/helpers.ts  Small helpers (unique names, random numbers, dates)
test-data/          The values the tests type in: <module>/<module>.ts, same module folders as tests/
tests/
  setup/            Logs in once as admin and saves the session
  test.list.ts      RUN ORDER: lists the modules in the app's menu order (the file Playwright runs)
  login/  employees/  holidays/  onboarding/  offboarding/  assets/  letters/  policies/  leave/  attendance/  payroll/  compensation/  statutory/  reimbursements/
```

## Naming

| What | Format | Example |
|---|---|---|
| Module folder (same name in `tests/`, `src/pages/`, `test-data/`) | lowercase, the app's menu name | `onboarding/` |
| Test file | camelCase `<action><Thing>.spec.ts` (first word small, next words start with a capital) | `tests/onboarding/onboardingTemplate.spec.ts` |
| Page file | camelCase `<screen>Page.ts`, exporting functions | `src/pages/onboarding/onboardingTemplatesPage.ts` |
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
| Letters | TC_016 create offer letter template → TC_017 generate the letter + check it in History |
| Policies | TC_018 create policy |
| Leave | TC_019 add leave type · TC_020 create leave policy · TC_021 view an employee's leave balance · TC_022 employee requests → TC_023 manager approves → TC_024 HR approves → TC_025 employee sees Approved |
| Attendance | TC_026 add shift · TC_027 assign shift · TC_028 regularize attendance |
| Payroll | TC_029 pay group · TC_030 payroll run · TC_031 process run · TC_032 release payslips |
| Compensation | TC_033 salary component · TC_034 CTC template · TC_035 assign CTC · TC_036 salary revision · TC_037 bonus plan · TC_038 flexi benefit plan |
| Statutory | TC_039 tax declaration · TC_040 TDS projection · TC_041 TDS 24Q · TC_042 PT challan · TC_043 ESI return · TC_044 EPF ECR · TC_045 PT slab · TC_046 LWF rate · TC_047 tax slab · TC_048 EPF/ESI slabs · TC_049 Form 16 · TC_050 labor rule set |
| Reimbursements | TC_051 reimbursement type |

Logins: every test uses the admin login from `.env.qa`, except the leave flow, which uses the
employee, manager and HR logins in `test-data/leave/leave.ts`.

## Run

```bash
npm install
npx playwright install

npm test                     # everything, one at a time
npm run test:headed          # with the browser visible
npm run test:smoke           # smoke suite: Employees, Payroll and Compensation (tag @smoke)
npm run test:employees       # one module (login, employees, holidays, onboarding, offboarding, assets, letters, policies, leave, attendance, payroll, compensation, statutory, reimbursements)
npm run test:tc TC_010       # one test case
npm run report               # open the last report
```

To watch a run in PowerShell, use npx directly, e.g. `npx playwright test --grep "@smoke" --headed` (PowerShell drops the `--` in `npm run x -- --headed`).

## Adding a test

1. Write the screen's steps as functions in `src/pages/<module>/<screen>Page.ts`, e.g. `export async function addAsset(page: Page, asset: AssetData) { ... }`.
2. Put the values in `test-data/<module>/<module>.ts`.
3. Write the test in `tests/<module>/<action><Thing>.spec.ts`: `export function xxxTests() { test('TC_0NN ...', async ({ page }) => { await addAsset(page, asset); }) }`, and call it in `tests/test.list.ts`.
