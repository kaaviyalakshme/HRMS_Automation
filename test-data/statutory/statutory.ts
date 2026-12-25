import { TaxDeclarationData, TdsProjectionData } from '@pages/statutory/taxPage';
import {
  Tds24QData,
  PtChallanData,
  EsiReturnData,
  EpfEcrData,
} from '@pages/statutory/statutoryPage';
import { PtSlabData } from '@pages/statutory/ptSlabsPage';
import { LwfRateData } from '@pages/statutory/lwfRatesPage';
import { TaxSlabData } from '@pages/statutory/taxSlabsPage';
import { EpfEsiSlabsData } from '@pages/statutory/epfEsiSlabsPage';
import { Form16Data } from '@pages/statutory/form16Page';
import { LaborRuleSetData } from '@pages/statutory/laborRulesPage';
import { randomNumber } from '@utils/helpers';

const thisYear = new Date().getFullYear();

/** Tax declaration created in TC_039 (for the logged-in admin). */
export const taxDeclaration: TaxDeclarationData = {
  financialYear: thisYear + '-' + (thisYear + 1), // e.g. "2026-2027"
  regime: 'Old Regime',
  deductions: [
    { label: 'Section 80C', amount: '150000' },
    { label: '80D - Health Insurance (Self & Family)', amount: '25000' },
  ],
};

/** Figures entered in the TDS Projection calculator in TC_040. */
export const tdsProjection: TdsProjectionData = {
  annualGrossIncome: '1200000',
  section80C: '150000',
  section80D: '25000',
  hraExemption: '120000',
};

// Statutory filings (TC_041 – TC_044) use February 2027: the month whose payroll is
// processed and released in the Payroll tests (PR-2027-02-001), so there is salary data to file.

/** TDS 24Q return for January – March 2027 (Q4 of FY 2026-2027). */
export const tds24Q: Tds24QData = {
  quarter: 'Q4 (Jan-Mar)',
  financialYear: '2026-2027',
};

export const ptChallan: PtChallanData = {
  month: 'Feb',
  year: '2027',
  state: 'KA — Karnataka',
};

/** ESI employer code: 17 digits. */
export const esiReturn: EsiReturnData = {
  month: 'Feb',
  year: '2027',
  employerCode: '53000123450001001',
};

/** EPF establishment code: state + office letters, 7 digits, 3-digit extension. */
export const epfEcr: EpfEcrData = {
  month: 'Feb',
  year: '2027',
  establishmentCode: 'KABNG0012345000',
};

/**
 * PT slab created in TC_045: Gujarat charges ₹200 a month on salaries of ₹12,000 and above.
 * "Slab From" gets a few random rupees added so each run creates a new slab.
 */
export const ptSlab: PtSlabData = {
  state: 'GJ - Gujarat',
  financialYear: thisYear + '-' + (thisYear + 1), // e.g. "2026-2027"
  slabFrom: String(12000 + randomNumber(1, 999)),
  slabTo: '', // unlimited
  taxAmount: '200',
  februaryAdditional: '0',
  frequency: 'Monthly',
};

/**
 * LWF rate created in TC_046: Karnataka's rule (₹50 employee + ₹100 employer, once a year in December,
 * paid by 15 January), set up for NEXT financial year. Each state can have only one rate per year and
 * this year's rates already exist, so the test uses next year and deletes its rate again at the end.
 */
export const lwfRate: LwfRateData = {
  state: 'KA - Karnataka',
  stateName: 'Karnataka',
  financialYear: thisYear + 1 + '-' + (thisYear + 2), // e.g. "2027-2028"
  employeeAmount: '50',
  employerAmount: '100',
  frequency: 'Annual',
  deductionMonths: '12',
  statutoryDeductionDates: '31 Dec',
  submissionDueDates: '15 Jan',
};

/**
 * Tax slab added in TC_047 to the New Regime: income above ₹1 crore taxed at 33%, with a 10% surcharge
 * above ₹1 crore. The real tax slabs are used by payroll, so the test deletes this slab again at the end.
 */
export const taxSlab: TaxSlabData = {
  financialYear: thisYear + '-' + (thisYear + 1), // e.g. "2026-2027"
  regime: 'New Regime',
  slabFrom: '10000000',
  slabTo: '', // unlimited
  taxRate: '0.33',
  surchargeRate: '0.10',
  surchargeThreshold: '10000000',
  rateShown: '33.00%',
};

/**
 * EPF/ESI settings saved in TC_048, for NEXT financial year so the current payroll is not affected.
 * These are the standard Indian statutory values:
 * EPF 12% + 12% on wages up to ₹15,000 (EPS 8.33%, admin 0.5% with ₹500 minimum, EDLI 0.5%),
 * ESI 0.75% employee + 3.25% employer when gross pay is ₹21,000 or less.
 */
export const epfEsiSlabs: EpfEsiSlabsData = {
  financialYear: thisYear + 1 + '-' + (thisYear + 2), // e.g. "2027-2028"
  epf: {
    wageCap: '15000',
    adminMin: '500',
    employeeRate: '12',
    employerRate: '12',
    epsRate: '8.33',
    adminCharges: '0.5',
    edliRate: '0.5',
    wageBasis: 'Basic + Special Allowance (Vivekananda 2019 SC ruling)',
    includeAdminEdliInCtc: false,
    autoComputeEmployeeDeductions: true,
  },
  esi: {
    employerRegistered: true,
    wageThreshold: '21000',
    employeeRate: '0.75',
    employerRate: '3.25',
  },
  effectiveDate: thisYear + 1 + '-04-01', // start of that financial year
  reason: 'EPF & MP Act 1952 and ESI Act 1948 standard rates - set by automation',
};

/**
 * Form 16 generated in TC_049 for Kishore K for FY 2026-2027 (the year of the Feb 2027 payroll).
 * "Regenerate if already exists" is ticked so the test also works on the next runs.
 */
export const form16: Form16Data = {
  employee: 'Kishore K',
  employeeCode: 'EMP-0001',
  financialYear: '2026-2027',
  regenerateIfExists: true,
};

/**
 * Labor rule set created in TC_050 from the Karnataka state template (overtime, night shift and
 * max-hours rules are filled in by the app). It starts next year so current attendance is not affected.
 */
export const laborRuleSet: LaborRuleSetData = {
  stateCode: 'KA',
  name: 'Automation Karnataka Factory Rules ' + randomNumber(1000, 9999),
  description: 'Created by automation',
  effectiveFrom: thisYear + 1 + '-01-01',
  effectiveTo: thisYear + 1 + '-12-31',
  priority: '1',
};
