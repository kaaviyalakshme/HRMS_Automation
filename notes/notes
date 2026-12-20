Employee flow, single login in one window

npm run test:flow
npm run test:flow:headed

This logs in once and runs Location, Designation, Department and Employee in order in the same window.

Run everything in one command

npx playwright test
npx playwright test --headed

This logs in once through auth.setup.ts, saves the session, and runs every spec file using it. Each file opens its own browser window, the files can run in parallel, and login.spec.ts still signs in separately to test the login form.

If you want everything, including Salary Components, in one window with one login, I can add a "Add salary component" step to the end of the flow in addEmployee.spec.ts. Then npm run test:flow:headed would cover all the modules.