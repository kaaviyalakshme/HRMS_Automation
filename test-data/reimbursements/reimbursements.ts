import { ReimbursementTypeData } from '@pages/reimbursements/reimbursementTypesPage';
import { randomNumber } from '@utils/helpers';

const number = randomNumber(1000, 9999); // keeps the name and code unique on each run

/**
 * Reimbursement type created in TC_051: monthly internet bill for work from home,
 * up to ₹1,000 a month / ₹12,000 a year, against bills, tax-free as a duty-related allowance.
 */
export const reimbursementType: ReimbursementTypeData = {
  name: 'Automation Internet Reimbursement ' + number,
  code: 'INT' + number,
  category: 'General',
  description: 'Monthly broadband bill for work from home',
  monthlyLimit: '1000',
  annualLimit: '12000',
  requiresReceipt: true,
  taxableBenefit: false,
  taxSection: '10(14)(i)', // Duty-related allowance (exempt up to actuals)
};
