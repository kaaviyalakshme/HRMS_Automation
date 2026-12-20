export type SalaryComponentOption =
  | 'Taxable'
  | 'Part of CTC'
  | 'Part of Gross'
  | 'Pro-rata (LOP)'
  | 'EPF Applicable'
  | 'ESI Applicable'
  | 'PT Applicable'
  | 'Is Statutory';

export type SalaryComponentData = {
  name: string;
  code: string;
  /** Start of the Component Type option, e.g. "De" for Deduction. */
  componentType: string;
  sortOrder: string;
  /** true = ticked, false = unticked. Applied in this order. */
  options: Partial<Record<SalaryComponentOption, boolean>>;
};

export type CtcTemplateComponent = {
  /** Option label, e.g. "Travel Allowance (TA) — earning". */
  component: string;
  /** Option label, e.g. "% of Basic". */
  calculation: string;
  percent: string;
};

export type CtcTemplateData = {
  name: string;
  description: string;
  minCtc: string;
  maxCtc: string;
  isDefault: boolean;
  components: CtcTemplateComponent[];
};

export type CtcAssignmentData = {
  employeeName: string;
  annualCtc: string;
  /** Typed into the template dropdown. */
  template: string;
  /** YYYY-MM-DD */
  effectiveFrom: string;
  /** Start of the reason option, typed into the dropdown. */
  reason: string;
};
