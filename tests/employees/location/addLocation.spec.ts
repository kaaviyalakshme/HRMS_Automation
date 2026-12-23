import { test } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/dashboardPage';
import {
  openLocationsPage,
  addLocation,
  expectLocationSaved,
} from '@pages/employees/location/locationsPage';
import { employeeSetup } from '@data/employees/employees';

export function addLocationTests() {
  test('TC_005 Add location', async ({ page }) => {
    await openDashboard(page);
    await openLocationsPage(page);
    await addLocation(page, employeeSetup.location);
    await expectLocationSaved(page);
  });
}
