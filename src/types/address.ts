export type AddressType =
  | 'home'
  | 'work'
  | 'other';

export interface Address {
  
  id: string;
railsId?: number;

  type: AddressType;

  label: string;

  addressLine: string;

  city: string;

  postalCode?: string;

  latitude?: number;

  longitude?: number;

  isDefault: boolean;
}