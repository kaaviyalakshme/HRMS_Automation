import { test } from '@fixtures/test';
import { validLoginTests } from './login/validLogin.spec';
import { invalidLoginTests } from './login/invalidLogin.spec';
import { addLocationTests } from './employees/location/addLocation.spec';
import { addDesignationTests } from './employees/designation/addDesignation.spec';
import { addDepartmentTests } from './employees/department/addDepartment.spec';
import { addEmployeeTests } from './employees/employee/addEmployee.spec';
import { addHolidayCalendarTests } from './holidays/addHolidayCalendar.spec';
import { addHolidayTests } from './holidays/addHoliday.spec';
import { onboardingDashboardTests } from './onboarding/onboardingDashboard.spec';
import { onboardingTemplateTests } from './onboarding/onboardingTemplate.spec';
import { offboardingDashboardTests } from './offboarding/offboardingDashboard.spec';
import { offboardingTemplateTests } from './offboarding/offboardingTemplate.spec';
import { addAssetTests } from './assets/addAsset.spec';
import { letterTemplateTests } from './letters/letterTemplate.spec';
import { generateLetterTests } from './letters/generateLetter.spec';
import { createPolicyTests } from './policies/createPolicy.spec';
import { addLeaveTypeTests } from './leave/addLeaveType.spec';
import { addLeavePolicyTests } from './leave/addLeavePolicy.spec';
import { viewLeaveBalanceTests } from './leave/viewLeaveBalance.spec';
import { leaveApprovalTests } from './leave/leaveApproval.spec';
import { addShiftTests } from './attendance/addShift.spec';
import { assignShiftTests } from './attendance/assignShift.spec';
import { regularizeAttendanceTests } from './attendance/regularizeAttendance.spec';
import { createPayGroupTests } from './payroll/createPayGroup.spec';
import { createPayrollRunTests } from './payroll/createPayrollRun.spec';
import { processPayrollRunTests } from './payroll/processPayrollRun.spec';
import { releasePayslipsTests } from './payroll/releasePayslips.spec';
import { addSalaryComponentTests } from './compensation/addSalaryComponent.spec';
import { addCtcTemplateTests } from './compensation/addCtcTemplate.spec';
import { assignCtcTests } from './employees/employee/assignCtc.spec';
import { createSalaryRevisionTests } from './compensation/createSalaryRevision.spec';
import { createBonusPlanTests } from './compensation/createBonusPlan.spec';
import { createFlexiPlanTests } from './compensation/createFlexiPlan.spec';
import { taxTests } from './statutory/tax.spec';
import { statutoryFilingTests } from './statutory/statutory.spec';
import { ptSlabTests } from './statutory/ptSlabs.spec';
import { lwfRateTests } from './statutory/lwfRates.spec';
import { taxSlabTests } from './statutory/taxSlabs.spec';
import { epfEsiSlabTests } from './statutory/epfEsiSlabs.spec';
import { form16Tests } from './statutory/form16.spec';
import { laborRuleTests } from './statutory/laborRules.spec';
import { reimbursementTypeTests } from './reimbursements/types.spec';

// RUN ORDER — the only file Playwright runs (besides setup). Tests run top to bottom, one at a time,
// in the order of the app's menu. Each *.spec.ts file only defines its tests; it is run from here.
// To change the order, move a line. To run one module: npm run test:<module> (uses the @tag).
// Smoke suite (@smoke): Employees, Payroll and Compensation — run with: npm run test:smoke

test.describe('Login', { tag: '@login' }, () => {
  // These tests check the login form itself, so they start logged out.
  test.use({ storageState: { cookies: [], origins: [] } });
  validLoginTests(); // TC_001
  invalidLoginTests(); // TC_002 - TC_004
});

test.describe('Employees', { tag: ['@employees', '@smoke'] }, () => {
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

test.describe('Payroll', { tag: ['@payroll', '@smoke'] }, () => {
  createPayGroupTests(); // TC_029
  createPayrollRunTests(); // TC_030
  processPayrollRunTests(); // TC_031
  releasePayslipsTests(); // TC_032
});

test.describe('Compensation', { tag: ['@compensation', '@smoke'] }, () => {
  addSalaryComponentTests(); // TC_033
  addCtcTemplateTests(); // TC_034
  assignCtcTests(); // TC_035
  createSalaryRevisionTests(); // TC_036 - builds on the CTC assigned in TC_035
  createBonusPlanTests(); // TC_037
  createFlexiPlanTests(); // TC_038
});

test.describe('Statutory', { tag: '@statutory' }, () => {
  taxTests(); // TC_039 - TC_040
  statutoryFilingTests(); // TC_041 - TC_044
  ptSlabTests(); // TC_045
  lwfRateTests(); // TC_046
  taxSlabTests(); // TC_047
  epfEsiSlabTests(); // TC_048
  form16Tests(); // TC_049
  laborRuleTests(); // TC_050
});

test.describe('Reimbursements', { tag: '@reimbursements' }, () => {
  reimbursementTypeTests(); // TC_051
});
