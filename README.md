# HRMS Automation

UI tests for the HRMS app with Playwright + TypeScript, written using the **Page Object Model (POM)**.

## Project structure

```
hrms-automation/
├── playwright.config.ts        Projects, timeouts, reporters, .env loading
├── .env.example                Template — copy to .env.qa / .env.staging
├── src/
│   ├── components/
│   │   └── SideMenu.ts         Left navigation menu (shared by every page)
│   ├── pages/                  One class per screen — all locators and actions live here
│   │   ├── BasePage.ts         Shared helpers (headings, inputs, dropdowns, Skip Tour)
│   │   ├── login/              LoginPage
│   │   ├── DashboardPage.ts
│   │   ├── employees/
│   │   │   ├── location/       LocationsPage
│   │   │   ├── designation/    DesignationsPage
│   │   │   ├── department/     DepartmentsPage
│   │   │   └── employee/       EmployeesPage, EmployeeDetailsPage
│   │   ├── compensation/       SalaryComponents, CtcTemplates
│   │   ├── attendance/         Shifts
│   │   ├── payroll/            PayGroups, PayrollRuns, PayrollRunDetails
│   │   └── leave/              MyLeaves, LeaveRequests
│   ├── fixtures/test.ts        Custom `test` that gives every page object + loginAs()
│   ├── types/                  Shapes of the test data (LocationData, ShiftData, ...)
│   └── utils/helpers.ts        uniqueSuffix, randomNumber, date helpers
├── test-data/                  The values the tests type in (one file per module)
│   ├── users.ts  login.ts  employees.ts  compensation.ts  attendance.ts  payroll.ts
├── tests/
│   ├── setup/auth.setup.ts     Logs in once with the valid admin login and saves the session (runs first)
│   ├── hrms.spec.ts            RUN ORDER — lists the modules in the app's menu order; tests run top to bottom
│   ├── login/                  login (TC_001), invalidLogin (TC_002–TC_004, negative cases)
│   ├── employees/
│   │   ├── location/           addLocation (TC_005)
│   │   ├── designation/        addDesignation (TC_006)
│   │   ├── department/         addDepartment (TC_007)
│   │   └── employee/           addEmployee (TC_008)
│   ├── leave/                  leaveApproval (TC_009–TC_012): employee requests → manager approves → HR approves
│   ├── attendance/             addShift (TC_013), assignShift (TC_014)
│   ├── payroll/                newPayGroup (TC_015), newPayrollRun (TC_016), processPayrollRun (TC_017),
│   │                           releasePayslips (TC_018)
│   └── compensation/           addSalaryComponents (TC_019), addCTCTemplate (TC_020), assignCTC (TC_021)
└── docs/                       Notes
```

## Rules of thumb

- **Locators only in `src/pages`.** If a button label changes, fix it in one page class.
- **Values only in `test-data`.** Tests import the data and pass it to page methods.
- **New test file:** write it as `export function xxxTests() { test('TC_0NN ...', ...) }` in its module folder,
  then add a call to it in `tests/hrms.spec.ts` where it should run.
- **Tests import `test` from `@fixtures/test`** and ask for the pages they need:
  `test('...', async ({ dashboardPage, locationsPage }) => { ... })`.
- New screen → new class in `src/pages/<module>/` extending `BasePage`, then add it to `src/fixtures/test.ts`.

## Running

```bash
npm install
npx playwright install

npm test                        # everything, one at a time, in the app's menu order
npm run test:headed             # same, with the browser visible
npm run test:slow               # headed and slowed down
npm run test:tc TC_010          # one test case by its ID

npm run test:login              # one module: login | employees | leave | attendance | payroll | compensation
npm run test:leave:headed       # leave approval flow (employee → manager → HR)
npm run report                  # open the last HTML report

npm run typecheck
npm run lint
```

Set `RELEASE_RUN_ID` in `test-data/payroll.ts` to a Finalized run before TC_018 (release payslips).

Generated folders (`playwright-report/`, `test-results/`, `downloads/`, `playwright/.auth/`) are ignored by git
and recreated on each run.
