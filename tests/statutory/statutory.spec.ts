import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openStatutoryFilingsPage,
  generateTds24Q,
  generatePtChallan,
  generateEsiReturn,
  generateEpfEcr,
  filingRow,
} from '@pages/statutory/statutoryPage';
import { tds24Q, ptChallan, esiReturn, epfEcr } from '@data/statutory/statutory';

export function statutoryFilingTests() {
  test('TC_041 Generate TDS 24Q', async ({ page }) => {
    await openDashboard(page);
    await openStatutoryFilingsPage(page);
    await generateTds24Q(page, tds24Q);
    await expect(filingRow(page, 'TDS 24Q', 'Q4 ' + tds24Q.financialYear)).toBeVisible();
  });

  test('TC_042 Generate PT challan', async ({ page }) => {
    await openDashboard(page);
    await openStatutoryFilingsPage(page);
    await generatePtChallan(page, ptChallan);
    await expect(
      filingRow(page, 'PT Challan', ptChallan.month + ' ' + ptChallan.year),
    ).toBeVisible();
  });

  test('TC_043 Generate ESI return', async ({ page }) => {
    await openDashboard(page);
    await openStatutoryFilingsPage(page);
    await generateEsiReturn(page, esiReturn);
    await expect(
      filingRow(page, 'ESI Return', esiReturn.month + ' ' + esiReturn.year),
    ).toBeVisible();
  });

  test('TC_044 Generate EPF ECR', async ({ page }) => {
    await openDashboard(page);
    await openStatutoryFilingsPage(page);
    await generateEpfEcr(page, epfEcr);
    await expect(filingRow(page, 'EPF ECR', epfEcr.month + ' ' + epfEcr.year)).toBeVisible();
  });
}
