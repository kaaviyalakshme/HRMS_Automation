import { AssetData } from '@pages/assets/assetsPage';
import { uniqueSuffix } from '@utils/helpers';

const id = uniqueSuffix(); // unique per run

export const asset: AssetData = {
  name: `Dell Latitude 5440 ${id}`,
  category: 'Laptop',
  condition: 'New',
  serialNumber: `SN-${id}`,
  purchaseDate: `${new Date().getFullYear()}-01-10`,
  purchaseCost: '75000',
  notes: 'Created by automation',
};
