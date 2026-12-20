export type ShiftData = {
  name: string;
  code: string;
  /** HH:MM */
  startTime: string;
  /** HH:MM */
  endTime: string;
  breakMinutes: string;
  graceMinutes: string;
  description: string;
};

export type ShiftAssignmentData = {
  shiftName: string;
  /** YYYY-MM-DD */
  fromDate: string;
  /** Text typed into "Search employees...". */
  search: string;
  /** Picks the employee by ID, e.g. "EMP-0002" (names can repeat). */
  employeeId: string;
};
