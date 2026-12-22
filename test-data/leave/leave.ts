import { LeaveTypeData } from '@pages/leave/LeaveTypesPage';
import { LeavePolicyData } from '@pages/leave/LeavePoliciesPage';
import { randomNumber } from '@utils/helpers';

// Passwords come from .env.qa, never from the code.

// The three logins used ONLY by the leave approval flow (tests/leave/leave-approval.spec.ts):
//   the employee requests leave, the manager approves first, HR approves second.
// They all use LEAVE_USERS_PASSWORD from .env.qa.
const leavePassword = process.env.LEAVE_USERS_PASSWORD || '';

export const USERS = {
  employee: { email: 'kishore@gmail.com', password: leavePassword, name: 'Kishore K' }, // name as approvers see it
  manager: { email: 'priya123@gmail.com', password: leavePassword, name: 'Priya' },
  hr: { email: 'kiyara@gmail.com', password: leavePassword, name: 'Kiyara' },
};

// The names you can pass to loginAs(). Add a name here when you add a person above.
export type UserName = 'employee' | 'manager' | 'hr';

/** Leave type created in TC_019 (unique name and code per run). */
const number = randomNumber(1000, 9999);
export const leaveType: LeaveTypeData = {
  name: 'Automation Study Leave ' + number,
  code: 'AT' + number,
  category: 'Casual Leave',
  maxDaysPerRequest: '3',
  maxConsecutiveDays: '3',
  noticeDaysRequired: '2',
  carryForward: true,
  applicableGender: 'All',
};

/** Leave policy created in TC_020 (unique name per run). */
export const leavePolicy: LeavePolicyData = {
  name: 'Automation Leave Policy ' + number,
  effectiveFrom: new Date().getFullYear() + 1 + '-01-01',
  description: 'Created by automation',
  leaveType: 'Sick Leave',
  daysPerYear: '12',
  accrual: 'Monthly',
};

/** Employee whose leave balance is looked up in TC_021. */
export const balanceEmployee = 'Kishore K';
