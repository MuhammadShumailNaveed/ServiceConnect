import { baseApi } from '../baseApi';

import {
  ServiceCategory,
  RecommendedProvider,
  RecentBooking,
} from '../../types/home';

export const homeApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getServiceCategories: builder.query<
      ServiceCategory[],
      void
    >({
      query: () => '/services/categories',

      providesTags: ['Category'],

      transformResponse: (
        response: any,
      ) => {
        return response.data ?? response;
      },
    }),

    getRecommendedProviders: builder.query<
      RecommendedProvider[],
      void
    >({
      query: () =>
        '/providers/recommended',

      providesTags: ['Provider'],

      transformResponse: (
        response: any,
      ) => {
        return response.data ?? response;
      },
    }),

    getRecentBookings: builder.query<
      RecentBooking[],
      void
    >({
      query: () => '/bookings/recent',

      providesTags: ['Booking'],

      transformResponse: (
        response: any,
      ) => {
        return response.data ?? response;
      },
    }),
  }),
});

export const {
  useGetServiceCategoriesQuery,
  useGetRecommendedProvidersQuery,
  useGetRecentBookingsQuery,
} = homeApi;