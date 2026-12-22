import { Page, expect } from '@playwright/test';
import { chooseByTyping, expectHeading, input, openMenu, select } from '../../common';

export type LocationData = {
  name: string;
  code: string;
  addressLine1: string;
  city: string;
  /** Typed into the State dropdown, e.g. "Tamilnadu". */
  state: string;
  pincode: string;
  country: string;
  /** Start of the Location Type option, e.g. "Re" for Regional. */
  locationType: string;
  timezone: string;
  geoFenceRadius: string;
  shiftStart: string;
  shiftEnd: string;
  isHeadquarters: boolean;
};

// Employees → Locations

export async function openLocationsPage(page: Page) {
  await openMenu(page, 'Employees', 'Locations');
  await expectHeading(page, 'Locations');
}

export async function addLocation(page: Page, location: LocationData) {
  await page.getByRole('button', { name: 'Add Location' }).click();
  await input(page, 'location-name-*').fill(location.name);
  await input(page, 'location-code-*').fill(location.code);
  await input(page, 'address-line-1').fill(location.addressLine1);
  await input(page, 'city-*').fill(location.city);
  await chooseByTyping(page, select(page, 'state-code-(pt/lwf)-*'), location.state);
  await input(page, 'pincode').fill(location.pincode);
  await input(page, 'country').fill(location.country);
  await chooseByTyping(page, select(page, 'location-type'), location.locationType);
  await input(page, 'timezone').fill(location.timezone);
  await input(page, 'geo-fence-radius-(m)').fill(location.geoFenceRadius);
  await input(page, 'default-shift-start').fill(location.shiftStart);
  await input(page, 'default-shift-end').fill(location.shiftEnd);
  if (location.isHeadquarters) {
    await page.getByRole('checkbox', { name: 'Is Headquarters' }).check();
  }
  await page.getByRole('button', { name: 'Create Location' }).click();
}

/** The form closes only when the location was saved. */
export async function expectLocationSaved(page: Page) {
  await expect(page.getByRole('button', { name: 'Create Location' })).toBeHidden();
}
