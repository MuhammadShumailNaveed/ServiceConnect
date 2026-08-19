import {
  Address,
} from '../types/address';

export const mockAddresses: Address[] = [
  {
    id: 'address_1',

    type: 'home',

    label: 'Home',

    addressLine:
      '25 Main Street',

    city:
      'Frankfurt',

    postalCode:
      '60311',

    latitude:
      50.1109,

    longitude:
      8.6821,

    isDefault: true,
  },

  {
    id: 'address_2',

    type: 'work',

    label: 'Work',

    addressLine:
      '18 Business Avenue',

    city:
      'Frankfurt',

    postalCode:
      '60313',

    latitude:
      50.1155,

    longitude:
      8.6842,

    isDefault: false,
  },
];