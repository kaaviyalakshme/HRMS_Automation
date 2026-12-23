import { PayGroupData } from '@pages/payroll/payGroupsPage';
import { PayrollRunData } from '@pages/payroll/payrollRunsPage';

export const payGroup: PayGroupData = {
  name: 'Monthly Pay Group',
  frequency: 'Mon',
  cutoffDay: '25',
  payDay: '1',
  description: 'Two cycles per month',
  isDefault: true,
};

/** Employee added to the pay group. */
export const payGroupEmployee = 'Kishore K';

export const payrollRun: PayrollRunData = {
  month: 'January',
  year: '2027',
  runType: 'Regular (Monthly)',
  attendanceSource: 'Auto (from attendance records)',
  payGroup: 'All employees (no pay group filter)',
};

/** Run whose payslips releasePayslips.spec.ts releases. Must be Finalized (run processPayrollRun.spec.ts first). */
export const RELEASE_RUN_ID = 'PR-2027-02-001';

/** Folder the payslip PDFs are saved to. */
export const DOWNLOADS_DIR = 'downloads';
