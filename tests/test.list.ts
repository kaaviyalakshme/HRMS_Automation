import { test } from '@fixtures/test';
import { validLoginTests } from './login/valid-login.spec';
import { invalidLoginTests } from './login/invalid-login.spec';
import { addLocationTests } from './employees/location/add-location.spec';
import { addDesignationTests } from './employees/designation/add-designation.spec';
import { addDepartmentTests } from './employees/department/add-department.spec';
import { addEmployeeTests } from './employees/employee/add-employee.spec';
import { addHolidayCalendarTests } from './holidays/add-holiday-calendar.spec';
import { addHolidayTests } from './holidays/add-holiday.spec';
import { onboardingDashboardTests } from './onboarding/onboarding-dashboard.spec';
import { onboardingTemplateTests } from './onboarding/onboarding-template.spec';
import { offboardingDashboardTests } from './offboarding/offboarding-dashboard.spec';
import { offboardingTemplateTests } from './offboarding/offboarding-template.spec';
import { addAssetTests } from './assets/add-asset.spec';
import { letterTemplateTests } from './letters/letter-template.spec';
import { generateLetterTests } from './letters/generate-letter.spec';
import { createPolicyTests } from './policies/create-policy.spec';
import { addLeaveTypeTests } from './leave/add-leave-type.spec';
import { addLeavePolicyTests } from './leave/add-leave-policy.spec';
import { viewLeaveBalanceTests } from './leave/view-leave-balance.spec';
import { leaveApprovalTests } from './leave/leave-approval.spec';
import { addShiftTests } from './attendance/add-shift.spec';
import { assignShiftTests } from './attendance/assign-shift.spec';
import { regularizeAttendanceTests } from './attendance/regularize-attendance.spec';
import { createPayGroupTests } from './payroll/create-pay-group.spec';
import { createPayrollRunTests } from './payroll/create-payroll-run.spec';
import { processPayrollRunTests } from './payroll/process-payroll-run.spec';
import { releasePayslipsTests } from './payroll/release-payslips.spec';
import { addSalaryComponentTests } from './compensation/add-salary-component.spec';
import { addCtcTemplateTests } from './compensation/add-ctc-template.spec';
import { assignCtcTests } from './employees/employee/assign-ctc.spec';
import { createSalaryRevisionTests } from './compensation/create-salary-revision.spec';
import { createBonusPlanTests } from './compensation/create-bonus-plan.spec';
import { createFlexiPlanTests } from './compensation/create-flexi-plan.spec';

// RUN ORDER — the only file Playwright runs (besides setup). Tests run top to bottom, one at a time,
// in the order of the app's menu. Each *.spec.ts file only defines its tests; it is run from here.
// To change the order, move a line. To run one module: npm run test:<module> (uses the @tag).

test.describe('Login', { tag: '@login' }, () => {
  // These tests check the login form itself, so they start logged out.
  test.use({ storageState: { cookies: [], origins: [] } });
  validLoginTests(); // TC_001
  invalidLoginTests(); // TC_002 - TC_004
});

test.describe('Employees', { tag: '@employees' }, () => {
  // Each step uses what the step before created, so if one fails the rest are skipped.
  test.describe.configure({ mode: 'serial' });
  addLocationTests(); // TC_005
  addDesignationTests(); // TC_006
  addDepartmentTests(); // TC_007 - uses the location from TC_005
  addEmployeeTests(); // TC_008 - uses the designation and department from TC_006 / TC_007
});

test.describe('Holidays', { tag: '@holidays' }, () => {
  // The holiday is added to the calendar created just before, so if TC_009 fails TC_010 is skipped.
  test.describe.configure({ mode: 'serial' });
  addHolidayCalendarTests(); // TC_009
  addHolidayTests(); // TC_010
});

test.describe('Onboarding', { tag: '@onboarding' }, () => {
  onboardingDashboardTests(); // TC_011
  onboardingTemplateTests(); // TC_012
});

test.describe('Offboarding', { tag: '@offboarding' }, () => {
  offboardingDashboardTests(); // TC_013
  offboardingTemplateTests(); // TC_014
});

test.describe('Assets', { tag: '@assets' }, () => {
  addAssetTests(); // TC_015
});

test.describe('Letters', { tag: '@letters' }, () => {
  // The letter is generated from the template created just before, so if TC_016 fails TC_017 is skipped.
  test.describe.configure({ mode: 'serial' });
  letterTemplateTests(); // TC_016
  generateLetterTests(); // TC_017
});

test.describe('Policies', { tag: '@policies' }, () => {
  createPolicyTests(); // TC_018
});

test.describe('Leave', { tag: '@leave' }, () => {
  addLeaveTypeTests(); // TC_019
  addLeavePolicyTests(); // TC_020
  viewLeaveBalanceTests(); // TC_021
  leaveApprovalTests(); // TC_022 - TC_025
});

test.describe('Attendance', { tag: '@attendance' }, () => {
  addShiftTests(); // TC_026
  assignShiftTests(); // TC_027
  regularizeAttendanceTests(); // TC_028
});

test.describe('Payroll', { tag: '@payroll' }, () => {
  createPayGroupTests(); // TC_029
  createPayrollRunTests(); // TC_030
  processPayrollRunTests(); // TC_031
  releasePayslipsTests(); // TC_032
});

test.describe('Compensation', { tag: '@compensation' }, () => {
  addSalaryComponentTests(); // TC_033
  addCtcTemplateTests(); // TC_034
  assignCtcTests(); // TC_035
  createSalaryRevisionTests(); // TC_036 - builds on the CTC assigned in TC_035
  createBonusPlanTests(); // TC_037
  createFlexiPlanTests(); // TC_038
});
