import {
  baseApi,
} from '../baseApi';

import type {
  ServiceCategory,
  RecommendedProvider,
  RecentBooking,
} from '../../types/home';


/*
 * BACKEND TYPES ft abdullah johar
 */

interface BackendServiceCategory {
  id: number | string;

  name?: string;

  description?: string | null;
}


interface BackendProvider {
  id: number | string;

  user_id?: number | string;

  business_name?: string | null;

  description?: string | null;

  experience_years?: number | null;

  hourly_rate?: string | number | null;

  average_rating?: string | number | null;

  total_reviews?: number | null;
}


interface BackendBooking {
  id: number | string;

  customer_id?: number | string;

  provider_id?: number | string;

  service_category_id?: number | string;

  address_id?: number | string;

  scheduled_at?: string | null;

  estimated_duration?: number | null;

  customer_description?: string | null;

  provider_notes?: string | null;

  status?: string | null;

  estimated_price?: string | number | null;

  final_price?: string | number | null;

  cancellation_reason?: string | null;

  accepted_at?: string | null;

  started_at?: string | null;

  completed_at?: string | null;

  cancelled_at?: string | null;
}


interface BackendPagination {
  page: number;

  per_page: number;

  total_count: number;

  total_pages: number;
}


interface ServiceCategoriesResponse {
  categories?:
    BackendServiceCategory[];

  service_categories?:
    BackendServiceCategory[];
}


interface ProvidersResponse {
  providers:
    BackendProvider[];

  pagination?:
    BackendPagination;
}


interface BookingsResponse {
  bookings:
    BackendBooking[];

  pagination?:
    BackendPagination;
}



const numberValue = (
  value:
    string |
    number |
    null |
    undefined,
): number => {

  const parsed =
    Number(
      value ?? 0,
    );

  return Number.isFinite(
    parsed,
  )
    ? parsed
    : 0;
};


const mapCategory = (
  category:
    BackendServiceCategory,
): ServiceCategory => {

  return {
    id:
      String(
        category.id,
      ),

    name:
      category.name ??
      'Service',

    icon:
      'grid',

    color:
      '#E8F0FE',
  };
};


const mapProvider = (
  provider:
    BackendProvider,
): RecommendedProvider => {

  return {
    id:
      String(
        provider.id,
      ),

    name:
      provider.business_name ??
      'Service Provider',

    category:
      'Service Provider',

    rating:
      numberValue(
        provider.average_rating,
      ),

    reviewCount:
      numberValue(
        provider.total_reviews,
      ),

    hourlyRate:
      numberValue(
        provider.hourly_rate,
      ),

    distance:
      0,

    image:
      '',

    verified:
      false,
  };
};


const normalizeBookingStatus = (
  status:
    | string
    | null
    | undefined,
): RecentBooking['status'] => {

  switch (
    status?.toLowerCase()
  ) {

    case 'pending':
      return 'pending';

    case 'accepted':
      return 'accepted';

    case 'rejected':
      return 'rejected';

    case 'confirmed':
      return 'confirmed';

    case 'in_progress':
      return 'in_progress';

    case 'completed':
      return 'completed';

    case 'cancelled':
      return 'cancelled';

    default:
      return 'pending';
  }
};


const mapBooking = (
  booking:
    BackendBooking,
): RecentBooking => {

  let date =
    'Scheduled date';

  let time =
    'Scheduled time';


  if (
    booking.scheduled_at
  ) {

    const parsed =
      new Date(
        booking.scheduled_at,
      );


    if (
      !Number.isNaN(
        parsed.getTime(),
      )
    ) {

      date =
        parsed.toLocaleDateString();

      time =
        parsed.toLocaleTimeString(
          [],
          {
            hour:
              '2-digit',

            minute:
              '2-digit',
          },
        );
    }
  }


  return {
    id:
      String(
        booking.id,
      ),

    providerName:
      booking.provider_id !==
      undefined
        ? `Provider #${booking.provider_id}`
        : 'Service Provider',

    serviceName:
      booking.service_category_id !==
      undefined
        ? `Service #${booking.service_category_id}`
        : 'Service',

    date,

    time,

    status:
      normalizeBookingStatus(
        booking.status,
      ),

    amount:
      numberValue(
        booking.final_price ??
        booking.estimated_price,
      ),

    image:
      '',
  };
};


/*
 * HOME API
 
*/

export const homeApi =
  baseApi.injectEndpoints({

    endpoints:
      builder => ({

        /*
        
        * SERVICE CATEGORIES APi         
        
         * GET /api/v1/service-categories
         */

        getServiceCategories:
          builder.query<
            ServiceCategory[],
            void
          >({

            query:
              () =>
                '/service-categories',

            providesTags: [
              'Category',
            ],

            transformResponse:
              (
                response:
                  BackendServiceCategory[] |
                  ServiceCategoriesResponse,
              ): ServiceCategory[] => {

                if (
                  Array.isArray(
                    response,
                  )
                ) {

                  return response.map(
                    mapCategory,
                  );
                }


                const categories =
                  response.categories ??
                  response.service_categories ??
                  [];


                return categories.map(
                  mapCategory,
                );
              },
          }),


        /*
         * PROVIDERS Api
         * GET /api/v1/providers
         */

        getRecommendedProviders:
          builder.query<
            RecommendedProvider[],
            void
          >({

            query:
              () => ({
                url:
                  '/providers',

                method:
                  'GET',

                params: {
                  page:
                    1,

                  per_page:
                    5,
                },
              }),

            providesTags: [
              'Provider',
            ],

            transformResponse:
              (
                response:
                  ProvidersResponse |
                  BackendProvider[],
              ): RecommendedProvider[] => {

                const providers =
                  Array.isArray(
                    response,
                  )
                    ? response
                    : response.providers ?? [];


                return providers.map(
                  mapProvider,
                );
              },
          }),


        /*
         * CUSTOMER BOOKINGS backend api
         * GET /api/v1/bookings
         */

        getRecentBookings:
          builder.query<
            RecentBooking[],
            void
          >({

            query:
              () => ({
                url:
                  '/bookings',

                method:
                  'GET',

                params: {
                  page:
                    1,

                  per_page:
                    5,
                },
              }),

            providesTags: [
              'Booking',
            ],

            transformResponse:
              (
                response:
                  BookingsResponse |
                  BackendBooking[],
              ): RecentBooking[] => {

                const bookings =
                  Array.isArray(
                    response,
                  )
                    ? response
                    : response.bookings ?? [];


                return bookings
                  .slice(
                    0,
                    5,
                  )
                  .map(
                    mapBooking,
                  );
              },
          }),
      }),
  });


export const {
  useGetServiceCategoriesQuery,

  useGetRecommendedProvidersQuery,

  useGetRecentBookingsQuery,
} = homeApi;