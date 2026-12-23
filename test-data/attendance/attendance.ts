import { ShiftAssignmentData, ShiftData } from '@pages/attendance/shiftsPage';
import { RegularizationData } from '@pages/attendance/regularizationsPage';

export const shift: ShiftData = {
  name: 'Day Shift',
  code: 'MS-002',
  startTime: '09:00',
  endTime: '18:00',
  breakMinutes: '60',
  graceMinutes: '15',
  description: 'General day shift',
};

// Two "Kaaviya K" exist (EMP-0002, EMP-0007), so the employee is picked by ID.
export const shiftAssignment: ShiftAssignmentData = {
  shiftName: 'Day Shift',
  fromDate: '2026-12-08',
  search: 'emp-0002',
  employeeId: 'EMP-0002',
};

/** Attendance regularized in TC_028 (for yesterday, the app's default date). */
export const regularization: RegularizationData = {
  employee: 'Kishore K',
  punchIn: '09:00',
  punchOut: '18:00',
  reason: 'Forgot to punch out',
};
