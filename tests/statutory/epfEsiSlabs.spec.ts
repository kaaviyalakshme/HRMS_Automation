import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openEpfEsiSlabsPage,
  fillEpfEsiSlabs,
  saveEpfEsiSlabs,
} from '@pages/statutory/epfEsiSlabsPage';
import { epfEsiSlabs } from '@data/statutory/statutory';

export function epfEsiSlabTests() {
  test('TC_048 Save EPF/ESI slabs', async ({ page }) => {
    await openDashboard(page);
    await openEpfEsiSlabsPage(page);
    await fillEpfEsiSlabs(page, epfEsiSlabs);
    const saved = await saveEpfEsiSlabs(page, epfEsiSlabs);

    // After the first run the values are already saved, so the app reports "no changes" - also fine
    if (!saved) {
      console.log('EPF/ESI slabs already had these values - nothing to save.');
    }

    // The EPF tab shows the saved value (the app shows it with decimals, e.g. "15000.00")
    await page.getByRole('button', { name: 'EPF', exact: true }).click();
    const wageCapShown = await page.getByLabel('Wage Cap (₹)').inputValue();
    expect(Number(wageCapShown)).toBe(Number(epfEsiSlabs.epf.wageCap));
  });
}
