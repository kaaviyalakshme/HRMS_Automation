import { TaxDeclarationData, TdsProjectionData } from '@pages/statutory/taxPage';
import {
  Tds24QData,
  PtChallanData,
  EsiReturnData,
  EpfEcrData,
} from '@pages/statutory/statutoryPage';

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
