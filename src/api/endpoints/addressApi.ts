import {baseApi} from '../baseApi';

import type {
  Address,
} from '../../types/address';

export interface RailsAddress {
  id: number;
  user_id: number;
  label: string;
  street: string;
  city: string;
  postal_code: string;
  latitude?: number | null;
  longitude?: number | null;
  is_default: boolean;
}

interface AddressesResponse {
  addresses?: RailsAddress[];
  data?: RailsAddress[];
}

interface CreateAddressResponse {
  message: string;
  address: RailsAddress;
}

export interface CreateAddressRequest {
  address: {
    label: string;
    street: string;
    city: string;
    postal_code: string;
    latitude?: number;
    longitude?: number;
    is_default: boolean;
  };
}

const mapRailsAddress = (
  address: RailsAddress,
): Address => {
  const label =
    address.label?.trim() ||
    'Other';

  const normalizedLabel =
    label.toLowerCase();

  let type:
    Address['type'] =
    'other';

  if (
    normalizedLabel === 'home'
  ) {
    type = 'home';
  } else if (
    normalizedLabel === 'work'
  ) {
    type = 'work';
  }

  return {
    id:
      String(address.id),

    railsId:
      address.id,

    type,

    label,

    addressLine:
      address.street ?? '',

    city:
      address.city ?? '',

    postalCode:
      address.postal_code ?? '',

    isDefault:
      Boolean(
        address.is_default,
      ),
  };
};

export const addressApi =
  baseApi.injectEndpoints({
    endpoints: builder => ({

      // -----------------------------------------------
      // GET CUSTOMER ADDRESSES
      // GET /api/v1/addresses
      // -----------------------------------------------

      getAddresses:
        builder.query<
          Address[],
          void
        >({

          query: () => ({
            url:
              '/addresses',

            method:
              'GET',
          }),

          transformResponse: (
            response:
              | RailsAddress[]
              | AddressesResponse,
          ): Address[] => {

            let addresses:
              RailsAddress[] = [];

            if (
              Array.isArray(
                response,
              )
            ) {
              addresses =
                response;
            } else if (
              response?.addresses &&
              Array.isArray(
                response.addresses,
              )
            ) {
              addresses =
                response.addresses;
            } else if (
              response?.data &&
              Array.isArray(
                response.data,
              )
            ) {
              addresses =
                response.data;
            }

            return addresses.map(
              mapRailsAddress,
            );
          },

          providesTags: [
            'User',
          ],
        }),

      // -----------------------------------------------
      // CREATE ADDRESS
      // POST /api/v1/addresses
      // -----------------------------------------------

      createAddress:
        builder.mutation<
          CreateAddressResponse,
          CreateAddressRequest
        >({

          query: body => ({
            url:
              '/addresses',

            method:
              'POST',

            body,
          }),

          invalidatesTags: [
            'User',
          ],
        }),
    }),
  });

export const {
  useGetAddressesQuery,
  useCreateAddressMutation,
} =
  addressApi;