import { baseApi } from '../baseApi';

import {
  RecentBooking,
} from '../../types/home';

interface CreateBookingRequest {
  providerId: string;
  serviceId: string;
  date: string;
  time: string;
  notes?: string;
}

interface CreateBookingResponse {
  booking: RecentBooking;
}

export const bookingApi =
  baseApi.injectEndpoints({
    endpoints: builder => ({
      getBookings: builder.query<
        RecentBooking[],
        void
      >({
        query: () => '/bookings',

        providesTags: ['Booking'],

        transformResponse: (
          response: any,
        ) => {
          return response.data ?? response;
        },
      }),

      createBooking: builder.mutation<
        CreateBookingResponse,
        CreateBookingRequest
      >({
        query: body => ({
          url: '/bookings',
          method: 'POST',
          body,
        }),

        invalidatesTags: [
          'Booking',
        ],
      }),

      cancelBooking: builder.mutation<
        void,
        string
      >({
        query: bookingId => ({
          url: `/bookings/${bookingId}/cancel`,
          method: 'POST',
        }),

        invalidatesTags: [
          'Booking',
        ],
      }),
    }),
  });

export const {
  useGetBookingsQuery,
  useCreateBookingMutation,
  useCancelBookingMutation,
} = bookingApi;