import {
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';

import { ENV } from '../config/env';

import {
  tokenStorage,
} from '../services/token';


export const baseApi = createApi({
  reducerPath: 'api',

  baseQuery: fetchBaseQuery({
    baseUrl:
      ENV.API_BASE_URL,

    prepareHeaders:
      async (
        headers,
      ) => {

        try {

          const tokens =
            await tokenStorage.getTokens();

          if (
            tokens?.accessToken
          ) {
            headers.set(
              'Authorization',
              `Bearer ${tokens.accessToken}`,
            );
          }

        } catch (error) {

          console.log(
            '[API] Failed to read access token:',
            error,
          );
        }

        headers.set(
          'Content-Type',
          'application/json',
        );

        headers.set(
          'Accept',
          'application/json',
        );

        return headers;
      },
  }),

  tagTypes: [
    'Category',
    'Provider',
    'Booking',
    'User',
    'Notification',
  ],

  endpoints: () => ({}),
});