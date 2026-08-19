import {
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';

import {
  Address,
} from '../types/address';

import {
  mockAddresses,
} from '../mocks/address.mock';

interface AddressState {
  addresses: Address[];

  selectedAddressId:
    | string
    | null;
}

const initialState:
  AddressState = {
    addresses:
      mockAddresses,

    selectedAddressId:
      mockAddresses.find(
        address =>
          address.isDefault,
      )?.id ?? null,
  };

const addressSlice =
  createSlice({
    name: 'addresses',

    initialState,

    reducers: {
      addAddress: (
        state,
        action: PayloadAction<Address>,
      ) => {
        const newAddress =
          action.payload;

        if (
          newAddress.isDefault
        ) {
          state.addresses =
            state.addresses.map(
              address => ({
                ...address,
                isDefault: false,
              }),
            );
        }

        state.addresses.push(
          newAddress,
        );

        if (
          newAddress.isDefault
        ) {
          state.selectedAddressId =
            newAddress.id;
        }
      },

      updateAddress: (
        state,
        action: PayloadAction<Address>,
      ) => {
        const updated =
          action.payload;

        if (
          updated.isDefault
        ) {
          state.addresses =
            state.addresses.map(
              address => ({
                ...address,
                isDefault:
                  address.id ===
                  updated.id,
              }),
            );
        }

        const index =
          state.addresses.findIndex(
            address =>
              address.id ===
              updated.id,
          );

        if (index !== -1) {
          state.addresses[index] =
            updated;
        }
      },

      deleteAddress: (
        state,
        action: PayloadAction<string>,
      ) => {
        const id =
          action.payload;

        const wasSelected =
          state.selectedAddressId ===
          id;

        state.addresses =
          state.addresses.filter(
            address =>
              address.id !== id,
          );

        if (wasSelected) {
          state.selectedAddressId =
            state.addresses[0]?.id ??
            null;
        }
      },

      selectAddress: (
        state,
        action: PayloadAction<string>,
      ) => {
        const exists =
          state.addresses.some(
            address =>
              address.id ===
              action.payload,
          );

        if (exists) {
          state.selectedAddressId =
            action.payload;
        }
      },

      setDefaultAddress: (
        state,
        action: PayloadAction<string>,
      ) => {
        state.addresses =
          state.addresses.map(
            address => ({
              ...address,

              isDefault:
                address.id ===
                action.payload,
            }),
          );

        state.selectedAddressId =
          action.payload;
      },
    },
  });

export const {
  addAddress,
  updateAddress,
  deleteAddress,
  selectAddress,
  setDefaultAddress,
} =
  addressSlice.actions;

export default
  addressSlice.reducer;