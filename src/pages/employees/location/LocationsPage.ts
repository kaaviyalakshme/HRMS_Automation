import { expect } from '@playwright/test';
import { BasePage } from '../../BasePage';
import { LocationData } from '@app-types/employees';

/** Employees → Locations */
export class LocationsPage extends BasePage {
  readonly createButton = this.page.getByRole('button', { name: 'Create Location' });

  async openFromMenu() {
    await this.menu.open('Employees', 'Locations');
    await this.expectHeading('Locations');
  }

  async add(location: LocationData) {
    await this.page.getByRole('button', { name: 'Add Location' }).click();
    await this.input('location-name-*').fill(location.name);
    await this.input('location-code-*').fill(location.code);
    await this.input('address-line-1').fill(location.addressLine1);
    await this.input('city-*').fill(location.city);
    await this.chooseByTyping(this.select('state-code-(pt/lwf)-*'), location.state);
    await this.input('pincode').fill(location.pincode);
    await this.input('country').fill(location.country);
    await this.chooseByTyping(this.select('location-type'), location.locationType);
    await this.input('timezone').fill(location.timezone);
    await this.input('geo-fence-radius-(m)').fill(location.geoFenceRadius);
    await this.input('default-shift-start').fill(location.shiftStart);
    await this.input('default-shift-end').fill(location.shiftEnd);
    if (location.isHeadquarters) {
      await this.page.getByRole('checkbox', { name: 'Is Headquarters' }).check();
    }
    await this.createButton.click();
  }

  /** The form closes only when the location was saved. */
  async expectSaved() {
    await expect(this.createButton).toBeHidden();
  }
}
