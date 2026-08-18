import {
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';

import { ENV } from '../config/env';

export const baseApi = createApi({
  reducerPath: 'api',

  baseQuery: fetchBaseQuery({
    baseUrl: ENV.API_BASE_URL,

    prepareHeaders: (
      headers,
      { getState },
    ) => {
      const state = getState() as any;

      const accessToken =
        state.auth?.accessToken;

      if (accessToken) {
        headers.set(
          'Authorization',
          `Bearer ${accessToken}`,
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