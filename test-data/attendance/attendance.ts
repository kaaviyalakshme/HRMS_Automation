import { ShiftAssignmentData, ShiftData } from '@pages/attendance/ShiftsPage';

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
