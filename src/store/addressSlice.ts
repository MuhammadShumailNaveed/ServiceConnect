import {
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';

import type {
  Address,
} from '../types/address';

interface AddressState {
  addresses: Address[];

  selectedAddressId: string | null;
}

const initialState: AddressState = {
  addresses: [],

  selectedAddressId: null,
};

const addressSlice =
  createSlice({
    name: 'addresses',

    initialState,

    reducers: {
      /*
       * SET ADDRESSES
       */

      setAddresses: (
        state,
        action: PayloadAction<Address[]>,
      ) => {
        const addresses =
          action.payload;

        state.addresses =
          addresses;

        /*
         * Prefer backend default address.
         */

        const defaultAddress =
          addresses.find(
            address =>
              address.isDefault,
          );

        if (defaultAddress) {
          state.selectedAddressId =
            defaultAddress.id;

          return;
        }

        /*
         * Preserve currently selected address
         * if it still exists.
         */

        if (
          state.selectedAddressId &&
          addresses.some(
            address =>
              address.id ===
              state.selectedAddressId,
          )
        ) {
          return;
        }

      
        state.selectedAddressId =
          addresses[0]?.id ??
          null;
      },


      
       // ADD ADDRESS
       
      addAddress: (
        state,
        action: PayloadAction<Address>,
      ) => {
        const newAddress =
          action.payload;

        /*
         * If this address is default,
         * remove default status from others.
         */

        if (newAddress.isDefault) {
          state.addresses =
            state.addresses.map(
              address => ({
                ...address,

                isDefault:
                  false,
              }),
            );
        }

        state.addresses.push(
          newAddress,
        );

        /*
         * Automatically select a newly-created
         *as default address.
         */

        if (newAddress.isDefault) {
          state.selectedAddressId =
            newAddress.id;
        }
      },


      /*
       * UPDATE ADDRESS
       */

      updateAddress: (
        state,
        action: PayloadAction<Address>,
      ) => {
        const updated =
          action.payload;

        /*
         * If updated address becomes default,
         *then we will remove default status from all others.
         */

        if (updated.isDefault) {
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


      /*
       *To DELETE ADDRESS
       */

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


      /*
       * SELECT ADDRESS
       */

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


      /*
       * SET DEFAULT ADDRESS
       */

      setDefaultAddress: (
        state,
        action: PayloadAction<string>,
      ) => {
        const id =
          action.payload;

        const exists =
          state.addresses.some(
            address =>
              address.id === id,
          );

        if (!exists) {
          return;
        }

        state.addresses =
          state.addresses.map(
            address => ({
              ...address,

              isDefault:
                address.id === id,
            }),
          );

        state.selectedAddressId =
          id;
      },


      /*
       * CLEAR
       */

      clearAddresses: state => {
        state.addresses = [];

        state.selectedAddressId =
          null;
      },
    },
  });

export const {
  setAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  selectAddress,
  setDefaultAddress,
  clearAddresses,
} =
  addressSlice.actions;

export default addressSlice.reducer;