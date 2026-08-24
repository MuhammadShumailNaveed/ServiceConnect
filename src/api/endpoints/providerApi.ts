import { baseApi } from '../baseApi';

import type {
  RecommendedProvider,
} from '../../types/home';

import type {
  ProviderDetails,
  ProviderService,
  ProviderAvailability,
  ProviderReview,
  ProviderSort,
} from '../../types/providers';

export interface ProviderSearchParams {
  search?: string;
  categoryId?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  radius?: number;
  minRating?: number;
  minPrice?: number;
  maxPrice?: number;
  availabilityDate?: string;
  availableOnly?: boolean;
  sort?: ProviderSort;
  page?: number;
  limit?: number;
}

export interface ProviderPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ProviderSearchResponse {
  data: RecommendedProvider[];
  pagination: ProviderPagination;
}

interface ProvidersApiResponse {
  providers?: any[];
  pagination?: {
    page?: number;
    per_page?: number;
    total_count?: number;
    total_pages?: number;
  };
}

interface ProviderApiResponse {
  provider?: any;
}

interface ProviderServicesApiResponse {
  provider_services?: any[];
}

interface AvailabilityApiResponse {
  availability?: any[];
}

interface ReviewsApiResponse {
  reviews?: any[];
}

const toNumber = (
  value: unknown,
  fallback = 0,
): number => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : fallback;
  }

  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : fallback;
};

const toStringValue = (
  value: unknown,
  fallback = '',
): string => {
  if (value === undefined || value === null) {
    return fallback;
  }

  return String(value);
};

const mapProvider = (
  provider: any,
): RecommendedProvider => {
  return {
    id: toStringValue(provider?.id),

    name:
      provider?.business_name ??
      provider?.businessName ??
      'Service Provider',

    category: 'Service Provider',

    rating: toNumber(
      provider?.average_rating ??
      provider?.averageRating,
    ),

    reviewCount: toNumber(
      provider?.total_reviews ??
      provider?.totalReviews,
    ),

    hourlyRate: toNumber(
      provider?.hourly_rate ??
      provider?.hourlyRate,
    ),

    image:
      provider?.profile_image_url ??
      provider?.profileImageUrl ??
      '',

    verified:
      (
        provider?.approval_status ??
        provider?.approvalStatus
      ) === 'approved',

    distance: 0,
  };
};

const mapService = (
  service: any,
): ProviderService => {
  return {
    id: toStringValue(service?.id),

    name:
      service?.name ??
      service?.description ??
      'Service',

    description:
      service?.description ?? '',

    price: toNumber(
      service?.base_price ??
      service?.basePrice,
    ),

    priceUnit:
      service?.price_type ??
      service?.priceType ??
      'per service',

    durationMinutes: toNumber(
      service?.duration_minutes ??
      service?.durationMinutes,
    ),

    providerProfileId: toStringValue(
      service?.provider_profile_id ??
      service?.providerProfileId,
    ),

    serviceCategoryId: toStringValue(
      service?.service_category_id ??
      service?.serviceCategoryId,
    ),

    active: service?.active !== false,
  };
};

const mapAvailability = (
  availability: any,
): ProviderAvailability => {
  const dayOfWeek = toNumber(
    availability?.day_of_week ??
    availability?.dayOfWeek,
  );

  const dayNames = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  return {
    id: toStringValue(availability?.id),

    providerProfileId: toStringValue(
      availability?.provider_profile_id ??
      availability?.providerProfileId,
    ),

    dayOfWeek,

    day:
      dayNames[dayOfWeek] ??
      `Day ${dayOfWeek}`,

    isAvailable:
      availability?.active !== false,

    startTime:
      availability?.start_time ??
      availability?.startTime ??
      '',

    endTime:
      availability?.end_time ??
      availability?.endTime ??
      '',

    active:
      availability?.active !== false,
  };
};

const mapReview = (
  review: any,
): ProviderReview => {
  return {
    id: toStringValue(review?.id),

    customerId: toStringValue(
      review?.customer_id ??
      review?.customerId,
    ),

    providerId: toStringValue(
      review?.provider_id ??
      review?.providerId,
    ),

    bookingId: toStringValue(
      review?.booking_id ??
      review?.bookingId,
    ),

    customerName:
      review?.customer?.first_name ??
      review?.customer?.firstName ??
      'Customer',

    rating: toNumber(review?.rating),

    comment: review?.comment ?? '',

    createdAt:
      review?.created_at ??
      review?.createdAt ??
      '',

    updatedAt:
      review?.updated_at ??
      review?.updatedAt ??
      '',
  };
};

export const providerApi =
  baseApi.injectEndpoints({
    endpoints: builder => ({
      searchProviders:
        builder.query<
          ProviderSearchResponse,
          ProviderSearchParams | void
        >({
          query: params => ({
            url: '/providers',
            params: {
              page: params?.page ?? 1,
              per_page: params?.limit ?? 20,
            },
          }),

          transformResponse: (
            response: ProvidersApiResponse,
          ): ProviderSearchResponse => {
            const providers = (
              Array.isArray(response?.providers)
                ? response.providers
                : []
            ).map(mapProvider);

            const backendPagination =
              response?.pagination;

            const page = toNumber(
              backendPagination?.page,
              1,
            );

            const limit = toNumber(
              backendPagination?.per_page,
              20,
            );

            const total = toNumber(
              backendPagination?.total_count,
              providers.length,
            );

            const totalPages = toNumber(
              backendPagination?.total_pages,
              Math.max(
                1,
                Math.ceil(total / limit),
              ),
            );

            return {
              data: providers,
              pagination: {
                page,
                limit,
                total,
                totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1,
              },
            };
          },

          providesTags: result =>
            result
              ? [
                  ...result.data.map(provider => ({
                    type: 'Provider' as const,
                    id: provider.id,
                  })),
                  {
                    type: 'Provider' as const,
                    id: 'LIST',
                  },
                ]
              : [
                  {
                    type: 'Provider' as const,
                    id: 'LIST',
                  },
                ],
        }),

      getProviderById:
        builder.query<
          ProviderDetails,
          string
        >({
          query: providerId =>
            `/providers/${providerId}`,

          transformResponse: (
            response: ProviderApiResponse,
          ): ProviderDetails => {
            const provider =
              response?.provider;

            if (!provider) {
              throw new Error(
                'Provider not found.',
              );
            }

            return {
              id: toStringValue(provider.id),

              name:
                provider?.business_name ??
                provider?.businessName ??
                'Service Provider',

              image:
                provider?.profile_image_url ??
                provider?.profileImageUrl ??
                '',

              category: 'Service Provider',

              description:
                provider?.description ?? '',

              verified:
                (
                  provider?.approval_status ??
                  provider?.approvalStatus
                ) === 'approved',

              rating: toNumber(
                provider?.average_rating ??
                provider?.averageRating,
              ),

              reviewCount: toNumber(
                provider?.total_reviews ??
                provider?.totalReviews,
              ),

              completedJobs: toNumber(
                provider?.completed_jobs ??
                provider?.completedJobs,
              ),

              hourlyRate: toNumber(
                provider?.hourly_rate ??
                provider?.hourlyRate,
              ),

              distance: 0,

              location:
                provider?.location ??
                undefined,

              services: [],
              reviews: [],
              availability: [],
            };
          },

          providesTags: (
            _result,
            _error,
            providerId,
          ) => [
            {
              type: 'Provider',
              id: providerId,
            },
          ],
        }),

      getProviderServices:
        builder.query<
          ProviderService[],
          string | void
        >({
          query: () => '/provider-services',

          transformResponse: (
            response: ProviderServicesApiResponse,
          ): ProviderService[] => {
            const services =
              Array.isArray(
                response?.provider_services,
              )
                ? response.provider_services
                : [];

            return services
              .map(mapService)
              .filter(
                service => service.active,
              );
          },

          providesTags: [
            {
              type: 'Provider',
              id: 'SERVICES',
            },
          ],
        }),

      getProviderAvailability:
        builder.query<
          ProviderAvailability[],
          string
        >({
          query: providerId =>
            `/providers/${providerId}/availability`,

          transformResponse: (
            response: AvailabilityApiResponse,
          ): ProviderAvailability[] => {
            const availability =
              Array.isArray(
                response?.availability,
              )
                ? response.availability
                : [];

            return availability
              .map(mapAvailability)
              .sort(
                (first, second) =>
                  (first.dayOfWeek ?? 0) -
                  (second.dayOfWeek ?? 0),
              );
          },

          providesTags: (
            _result,
            _error,
            providerId,
          ) => [
            {
              type: 'Provider',
              id:
                `${providerId}-availability`,
            },
          ],
        }),

      getProviderReviews:
        builder.query<
          ProviderReview[],
          string
        >({
          query: providerId =>
            `/providers/${providerId}/reviews`,

          transformResponse: (
            response: ReviewsApiResponse,
          ): ProviderReview[] => {
            const reviews =
              Array.isArray(
                response?.reviews,
              )
                ? response.reviews
                : [];

            return reviews.map(mapReview);
          },

          providesTags: (
            _result,
            _error,
            providerId,
          ) => [
            {
              type: 'Provider',
              id:
                `${providerId}-reviews`,
            },
          ],
        }),
    }),

    overrideExisting: true,
  });

export const {
  useSearchProvidersQuery,
  useGetProviderByIdQuery,
  useGetProviderServicesQuery,
  useGetProviderAvailabilityQuery,
  useGetProviderReviewsQuery,
} = providerApi;