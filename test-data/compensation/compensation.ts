import { CtcAssignmentData } from '@pages/employees/employee/employeeDetailsPage';
import { CtcTemplateData } from '@pages/compensation/ctcTemplatesPage';
import { SalaryComponentData } from '@pages/compensation/salaryComponentsPage';
import { SalaryRevisionData } from '@pages/compensation/salaryRevisionsPage';
import { BonusPlanData } from '@pages/compensation/bonusPage';
import { FlexiPlanData } from '@pages/compensation/flexiBenefitsPage';
import { uniqueSuffix } from '@utils/helpers';

export const salaryComponent: SalaryComponentData = {
  name: 'House Rent',
  code: 'HR_001',
  componentType: 'De',
  sortOrder: '23',
  options: [
    { label: 'Taxable', checked: false },
    { label: 'Part of CTC', checked: true },
    { label: 'Part of Gross', checked: false },
    { label: 'Pro-rata (LOP)', checked: false },
    { label: 'EPF Applicable', checked: true },
    { label: 'ESI Applicable', checked: true },
    { label: 'PT Applicable', checked: true },
    { label: 'Is Statutory', checked: true },
  ],
};

export const ctcTemplate: CtcTemplateData = {
  name: 'General CTC Template',
  description: 'Default CTC breakdown',
  minCtc: '500000',
  maxCtc: '1000000',
  isDefault: true,
  components: [
    { component: 'tax (LOP) — deduction', calculation: '% of Basic', percent: '10' },
    {
      component: 'Travel Allowance (TA) — earning',
      calculation: '% of Basic + Spl Allowance',
      percent: '20',
    },
    {
      component: 'Gratuity Provision (GRATUITY) — employer_contribution',
      calculation: '% of Gross',
      percent: '30',
    },
  ],
};

export const ctcAssignment: CtcAssignmentData = {
  employeeName: 'Kishore K',
  annualCtc: '600000',
  template: 'General CTC Template',
  effectiveFrom: '2026-11-17',
  reason: 'In',
};

const thisYear = new Date().getFullYear();
const financialYear = thisYear + '-' + (thisYear + 1); // e.g. "2026-2027"
const id = uniqueSuffix(); // unique names per run

/** Salary revision created in TC_036. The new CTC must be higher than the employee's current CTC. */
export const salaryRevision: SalaryRevisionData = {
  employee: 'Kishore K',
  revisionType: 'Annual Increment',
  effectiveDate: thisYear + 1 + '-04-01', // after Kishore's joining date (2027-01-01)
  newCtc: '660000', // a 10% raise on the current 6,00,000
  reason: 'Annual increment cycle',
};

/** Bonus plan created in TC_037. */
export const bonusPlan: BonusPlanData = {
  name: 'Automation Festival Bonus ' + id,
  displayInPayslip: 'Festival Bonus',
  bonusType: 'Festival',
  calculationMethod: 'Fixed Amount',
  amount: '10000',
  financialYear: financialYear,
  eligibilityMinDays: '90',
};

/** Flexi benefit plan created in TC_038. */
export const flexiPlan: FlexiPlanData = {
  name: 'Automation Flexi Plan ' + id,
  financialYear: financialYear,
  annualPoolAmount: '120000',
  effectiveFrom: thisYear + 1 + '-01-01',
  effectiveTo: thisYear + 1 + '-12-31',
  description: 'Created by automation',
};
