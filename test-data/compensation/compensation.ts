import { CtcAssignmentData } from '@pages/employees/employee/EmployeeDetailsPage';
import { CtcTemplateData } from '@pages/compensation/CtcTemplatesPage';
import { SalaryComponentData } from '@pages/compensation/SalaryComponentsPage';

export const salaryComponent: SalaryComponentData = {
  name: 'House Rent',
  code: 'HR_001',
  componentType: 'De',
  sortOrder: '23',
  options: {
    Taxable: false,
    'Part of CTC': true,
    'Part of Gross': false,
    'Pro-rata (LOP)': false,
    'EPF Applicable': true,
    'ESI Applicable': true,
    'PT Applicable': true,
    'Is Statutory': true,
  },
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
