export type PayGroupData = {
  name: string;
  /** Start of the Frequency option, e.g. "Mon" for Monthly. */
  frequency: string;
  cutoffDay: string;
  payDay: string;
  description: string;
  isDefault: boolean;
};

export type PayrollRunData = {
  month: string;
  year: string;
  runType: string;
  attendanceSource: string;
  payGroup: string;
};
