import { baseApi } from '../baseApi';

import {
  RecommendedProvider,
} from '../../types/home';

import {
  ProviderDetails,
  ProviderSort,
} from '../../types/providers';

export interface ProviderSearchParams {
  search?: string;
  categoryId?: string;

  latitude?: number;
  longitude?: number;

  radius?: number;

  minRating?: number;
  maxPrice?: number;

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

export const providerApi =
  baseApi.injectEndpoints({
    endpoints: builder => ({
      /*
       * --------------------------------------------------
       * SEARCH PROVIDERS
       * --------------------------------------------------
       */

      searchProviders:
        builder.query<
          ProviderSearchResponse,
          ProviderSearchParams
        >({
          query: ({
            search,
            categoryId,
            latitude,
            longitude,
            radius,
            minRating,
            maxPrice,
            availableOnly,
            sort = 'recommended',
            page = 1,
            limit = 20,
          }) => ({
            url: '/providers',

            params: {
              ...(search
                ? { search }
                : {}),

              ...(categoryId
                ? { categoryId }
                : {}),

              ...(latitude !== undefined
                ? { latitude }
                : {}),

              ...(longitude !== undefined
                ? { longitude }
                : {}),

              ...(radius !== undefined
                ? { radius }
                : {}),

              ...(minRating !== undefined &&
              minRating > 0
                ? { minRating }
                : {}),

              ...(maxPrice !== undefined
                ? { maxPrice }
                : {}),

              ...(availableOnly
                ? { availableOnly }
                : {}),

              sort,
              page,
              limit,
            },
          }),

          providesTags: result =>
            result
              ? [
                  ...result.data.map(
                    provider => ({
                      type:
                        'Provider' as const,
                      id: provider.id,
                    }),
                  ),

                  {
                    type:
                      'Provider' as const,
                    id: 'LIST',
                  },
                ]
              : [
                  {
                    type:
                      'Provider' as const,
                    id: 'LIST',
                  },
                ],

          transformResponse:
            (
              response: any,
            ): ProviderSearchResponse => {
              const data =
                response?.data ?? [];

              const pagination =
                response?.pagination ?? {
                  page: 1,
                  limit: 20,
                  total: data.length,
                  totalPages: 1,
                  hasNextPage: false,
                  hasPreviousPage: false,
                };

              return {
                data,
                pagination,
              };
            },
        }),

      /*
       * --------------------------------------------------
       * PROVIDER DETAILS
       * --------------------------------------------------
       */

      getProviderById:
        builder.query<
          ProviderDetails,
          string
        >({
          query: providerId =>
            `/providers/${providerId}`,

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

          transformResponse:
            (
              response: any,
            ): ProviderDetails => {
              return (
                response?.data ??
                response
              );
            },
        }),
    }),
  });

export const {
  useSearchProvidersQuery,
  useGetProviderByIdQuery,
} = providerApi;