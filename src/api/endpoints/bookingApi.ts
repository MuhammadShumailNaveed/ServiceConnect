import { baseApi } from '../baseApi';

import type {
  RecentBooking,
} from '../../types/home';

/*
 * CREATE BOOKING
 */

export interface CreateBookingRequest {
  booking: {
    provider_id: number;
    service_category_id: number;
    address_id: number;
    scheduled_at: string;
    estimated_duration: number;
    customer_description: string;
    estimated_price: number;
  };
}

export interface CreatedBooking {
  id: number;
  customer_id: number;
  provider_id: number;
  service_category_id: number;
  address_id: number;
  scheduled_at: string;
  estimated_duration: number;
  customer_description: string;
  provider_notes: string | null;
  status: string;
  estimated_price: string | number;
  final_price: string | number | null;
  cancellation_reason: string | null;
  accepted_at: string | null;
  started_at: string | null;
  completed_at: string | null;
  cancelled_at: string | null;
}

export interface CreateBookingResponse {
  message: string;
  booking: CreatedBooking;
}

/*
 * REVIEW
 */

export interface CreateReviewRequest {
  bookingId: string | number;

  review: {
    rating: number;
    comment: string;
  };
}

export interface Review {
  id: number;
  booking_id: number;
  rating: number;
  comment: string;
  provider_response?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface CreateReviewResponse {
  message?: string;
  review: Review;
}

interface BookingsResponse {
  bookings?: CreatedBooking[];
}

interface BookingResponse {
  booking?: CreatedBooking;
}

/*
 * MAP API BOOKING
 * Converts backend booking response
 * into the structure expected by
 * RecentBooking / BookingCard.
 */

const mapBookingToRecentBooking = (
  booking: any,
): RecentBooking => {
  const scheduledAt =
    booking.scheduled_at ??
    booking.scheduledAt ??
    '';

  const date = scheduledAt
    ? new Date(
        scheduledAt,
      )
        .toISOString()
        .split('T')[0]
    : '';

  const time = scheduledAt
    ? new Date(
        scheduledAt,
      ).toLocaleTimeString(
        [],
        {
          hour: '2-digit',
          minute: '2-digit',
        },
      )
    : '';

  return {
    id: String(
      booking.id,
    ),

    providerName:
      booking.provider_name ??
      booking.providerName ??
      booking.provider?.name ??
      'Service Provider',

    serviceName:
      booking.service_name ??
      booking.serviceName ??
      booking.service?.name ??
      'Service',

    date,

    time,

    status:
      booking.status ??
      'pending',

    amount: Number(
      booking.final_price ??
      booking.estimated_price ??
      booking.estimatedPrice ??
      0,
    ),

    image:
      booking.provider?.image ??
      booking.provider?.image_url ??
      booking.provider_image ??
      booking.providerImage ??
      '',
  };
};

/*
 * BOOKING API
 */

export const bookingApi =
  baseApi.injectEndpoints({
    endpoints: builder => ({
      /*
       * GET BOOKINGS
       */

      getBookings:
        builder.query<
          RecentBooking[],
          void
        >({
          query: () => ({
            url: '/bookings',
            method: 'GET',
          }),

          transformResponse: (
            response:
              | BookingsResponse
              | CreatedBooking[]
              | {
                  data?: CreatedBooking[];
                },
          ): RecentBooking[] => {
            let bookings: CreatedBooking[] =
              [];

            /*
             * API returns an array
             */

            if (
              Array.isArray(
                response,
              )
            ) {
              bookings =
                response;
            }

            /*
             * API returns:
             *
             * {
             *   bookings: [...]
             * }
             */

            else if (
              response &&
              'bookings' in response &&
              Array.isArray(
                response.bookings,
              )
            ) {
              bookings =
                response.bookings;
            }

            /*
             * API returns:
             *
             * {
             *   data: [...]
             * }
             */

            else if (
              response &&
              'data' in response &&
              Array.isArray(
                response.data,
              )
            ) {
              bookings =
                response.data;
            }

            /*
             * Convert every API booking
             * into RecentBooking.
             */

            return bookings.map(
              mapBookingToRecentBooking,
            );
          },

          providesTags: [
            'Booking',
          ],
        }),

      /*
       * CREATE BOOKING
       */

      createBooking:
        builder.mutation<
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

      /*
       * GET SINGLE BOOKING
       */

      getBooking:
        builder.query<
          CreatedBooking,
          string | number
        >({
          query: bookingId => ({
            url:
              `/bookings/${bookingId}`,
            method: 'GET',
          }),

          transformResponse: (
            response:
              | BookingResponse
              | CreatedBooking,
          ): CreatedBooking => {
            if (
              response &&
              'booking' in response &&
              response.booking
            ) {
              return response.booking;
            }

            return response as CreatedBooking;
          },

          providesTags: (
            _result,
            _error,
            bookingId,
          ) => [
            {
              type: 'Booking',
              id: bookingId,
            },
          ],
        }),

      /*
       * CREATE REVIEW
       */

      createReview:
        builder.mutation<
          CreateReviewResponse,
          CreateReviewRequest
        >({
          query: ({
            bookingId,
            review,
          }) => ({
            url:
              `/bookings/${bookingId}/review`,

            method: 'POST',

            body: {
              review: {
                rating:
                  review.rating,

                comment:
                  review.comment,
              },
            },
          }),

          invalidatesTags: (
            _result,
            _error,
            { bookingId },
          ) => [
            'Booking',
            {
              type: 'Booking',
              id: bookingId,
            },
          ],
        }),

      /*
       * ACCEPT
       */

      acceptBooking:
        builder.mutation<
          any,
          string | number
        >({
          query: bookingId => ({
            url:
              `/bookings/${bookingId}/accept`,
            method: 'PATCH',
          }),

          invalidatesTags: [
            'Booking',
          ],
        }),

      /*
       * REJECT
       */

      rejectBooking:
        builder.mutation<
          any,
          string | number
        >({
          query: bookingId => ({
            url:
              `/bookings/${bookingId}/reject`,
            method: 'PATCH',
          }),

          invalidatesTags: [
            'Booking',
          ],
        }),

      /*
       * CONFIRM
       */

      confirmBooking:
        builder.mutation<
          any,
          string | number
        >({
          query: bookingId => ({
            url:
              `/bookings/${bookingId}/confirm`,
            method: 'PATCH',
          }),

          invalidatesTags: [
            'Booking',
          ],
        }),

      /*
       * START
       */

      startBooking:
        builder.mutation<
          any,
          string | number
        >({
          query: bookingId => ({
            url:
              `/bookings/${bookingId}/start`,
            method: 'PATCH',
          }),

          invalidatesTags: [
            'Booking',
          ],
        }),

      /*
       * COMPLETE
       */

      completeBooking:
        builder.mutation<
          any,
          string | number
        >({
          query: bookingId => ({
            url:
              `/bookings/${bookingId}/complete`,
            method: 'PATCH',
          }),

          invalidatesTags: [
            'Booking',
          ],
        }),

      /*
       * CANCEL
       */

      cancelBooking:
        builder.mutation<
          any,
          string | number
        >({
          query: bookingId => ({
            url:
              `/bookings/${bookingId}/cancel`,
            method: 'PATCH',
          }),

          invalidatesTags: [
            'Booking',
          ],
        }),
    }),
  });

/*
 * ======================================================
 * GENERATED HOOKS
 * ======================================================
 */

export const {
  useGetBookingsQuery,

  useCreateBookingMutation,

  useGetBookingQuery,

  useCreateReviewMutation,

  useAcceptBookingMutation,

  useRejectBookingMutation,

  useConfirmBookingMutation,

  useStartBookingMutation,

  useCompleteBookingMutation,

  useCancelBookingMutation,

} = bookingApi;