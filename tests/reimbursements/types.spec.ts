import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openReimbursementTypesPage,
  addReimbursementType,
  reimbursementTypeRow,
} from '@pages/reimbursements/reimbursementTypesPage';
import { reimbursementType } from '@data/reimbursements/reimbursements';

export function reimbursementTypeTests() {
  test('TC_051 Add reimbursement type', async ({ page }) => {
    await openDashboard(page);
    await openReimbursementTypesPage(page);
    await addReimbursementType(page, reimbursementType);

    // The new type is listed
    await expect(reimbursementTypeRow(page, reimbursementType.name)).toBeVisible();
  });
}
