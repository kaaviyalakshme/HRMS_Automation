import { test } from '@fixtures/test';
import { loginTests } from './login/login';
import { invalidLoginTests } from './login/invalidLogin';
import { addLocationTests } from './employees/location/addLocation';
import { addDesignationTests } from './employees/designation/addDesignation';
import { addDepartmentTests } from './employees/department/addDepartment';
import { addEmployeeTests } from './employees/employee/addEmployee';
import { addHolidayCalendarTests } from './holidays/addHolidayCalendar';
import { addHolidayTests } from './holidays/addHoliday';
import { leaveApprovalTests } from './leave/leaveApproval';
import { addShiftTests } from './attendance/addShift';
import { assignShiftTests } from './attendance/assignShift';
import { newPayGroupTests } from './payroll/newPayGroup';
import { newPayrollRunTests } from './payroll/newPayrollRun';
import { processPayrollRunTests } from './payroll/processPayrollRun';
import { releasePayslipsTests } from './payroll/releasePayslips';
import { addSalaryComponentsTests } from './compensation/addSalaryComponents';
import { addCtcTemplateTests } from './compensation/addCTCTemplate';
import { assignCtcTests } from './compensation/assignCTC';

// RUN ORDER — the tests run top to bottom, one at a time, in the order of the app's menu.
// To change the order, move a line. To run one module: npm run test:<module> (uses the @tag).

test.describe('Login', { tag: '@login' }, () => {
  // These tests check the login form itself, so they start logged out.
  test.use({ storageState: { cookies: [], origins: [] } });
  loginTests(); // TC_001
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

test.describe('Leave', { tag: '@leave' }, () => {
  leaveApprovalTests(); // TC_011 - TC_014
});

test.describe('Attendance', { tag: '@attendance' }, () => {
  addShiftTests(); // TC_015
  assignShiftTests(); // TC_016
});

test.describe('Payroll', { tag: '@payroll' }, () => {
  newPayGroupTests(); // TC_017
  newPayrollRunTests(); // TC_018
  processPayrollRunTests(); // TC_019
  releasePayslipsTests(); // TC_020
});

test.describe('Compensation', { tag: '@compensation' }, () => {
  addSalaryComponentsTests(); // TC_021
  addCtcTemplateTests(); // TC_022
  assignCtcTests(); // TC_023
});
