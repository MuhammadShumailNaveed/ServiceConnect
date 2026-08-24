import { baseApi } from '../baseApi';

import type {
  Address,
} from '../../types/address';

//RailsAddress
export interface RailsAddress {
  id: number;
  user_id: number;
  label: string;
  street: string;
  city: string;
  postal_code: string;
  is_default: boolean;
}


/*
 * RESPONSE TYPES
 */

interface AddressesResponse {
  addresses?: RailsAddress[];
  data?: RailsAddress[];
}


/*
 * ADDRESS MAPPER
 

 */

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
      String(
        address.id,
      ),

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


//AddressAPi
export const addressApi =
  baseApi.injectEndpoints({

    endpoints:
      builder => ({


        getAddresses:
          builder.query<
            Address[],
            void
          >({

            query:
              () => ({
                url:
                  '/addresses',

                method:
                  'GET',
              }),

            transformResponse:
              (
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

                }


                else if (
                  response?.addresses &&
                  Array.isArray(
                    response.addresses,
                  )
                ) {

                  addresses =
                    response.addresses;

                }


                else if (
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

            providesTags:
              [
                'User',
              ],
          }),
      }),
  });



export const {
  useGetAddressesQuery,
} = addressApi;