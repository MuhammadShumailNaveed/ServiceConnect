import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  RefreshControl,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useNavigation,
  useRoute,
} from '@react-navigation/native';

import type {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import type {
  RouteProp,
} from '@react-navigation/native';

import {
  graphqlProviderApi,
} from '../../api/graphqlProviderApi';

import type {
  GraphQLProvider,
} from '../../api/graphqlProviderApi';

import type {
  RecommendedProvider,
} from '../../types/home';

import type {
  ProviderFilters,
} from '../../types/providers';

import ProviderCard from '../../components/ProviderCard';

import ProviderFilterSheet from '../../components/ProviderFilterSheet';

import {
  styles,
} from './style';

import {
  colors,
} from '../../themes/colors';

import type {
  AppStackParamList,
} from '../../navigation/types';


// ======================================================
// TYPES
// ======================================================

type NavigationProp =
  NativeStackNavigationProp<
    AppStackParamList
  >;

type ProviderSearchRouteProp =
  RouteProp<
    AppStackParamList,
    'ProviderSearch'
  >;

type SortOption =
  | 'recommended'
  | 'rating'
  | 'price_low'
  | 'price_high';


// ======================================================
// CONSTANTS
// ======================================================

const PAGE_SIZE = 20;


// ======================================================
// SCREEN
// ======================================================

const ProviderSearchScreen =
  () => {

    // ==================================================
    // NAVIGATION
    // ==================================================

    const navigation =
      useNavigation<NavigationProp>();

    const route =
      useRoute<ProviderSearchRouteProp>();


    // ==================================================
    // ROUTE PARAMS
    // ==================================================

    const params =
      route.params ?? {};


    // ==================================================
    // SEARCH
    // ==================================================

    const [
      search,
      setSearch,
    ] = useState('');

    const [
      debouncedSearch,
      setDebouncedSearch,
    ] = useState('');


    // ==================================================
    // SORT
    // ==================================================

    const [
      sort,
      setSort,
    ] = useState<SortOption>(
      'recommended',
    );


    // ==================================================
    // REFRESH
    // ==================================================

    const [
      refreshing,
      setRefreshing,
    ] = useState(false);


    // ==================================================
    // FILTER SHEET
    // ==================================================

    const [
      filterVisible,
      setFilterVisible,
    ] = useState(false);


    // ==================================================
    // FILTERS
    // ==================================================

    const [
      filters,
      setFilters,
    ] = useState<ProviderFilters>(
      {},
    );


    // ==================================================
    // PROVIDERS
    // ==================================================

    const [
      allProviders,
      setAllProviders,
    ] = useState<
      RecommendedProvider[]
    >([]);


    // ==================================================
    // LOADING
    // ==================================================

    const [
      loading,
      setLoading,
    ] = useState(true);


    // ==================================================
    // ERROR
    // ==================================================

    const [
      error,
      setError,
    ] = useState(false);


    // ==================================================
    // LOCAL PAGINATION
    // ==================================================

    const [
      visibleCount,
      setVisibleCount,
    ] = useState(
      PAGE_SIZE,
    );


    // ==================================================
    // SEARCH DEBOUNCE
    // ==================================================

    useEffect(() => {

      const timer =
        setTimeout(() => {

          setDebouncedSearch(
            search.trim(),
          );

          setVisibleCount(
            PAGE_SIZE,
          );

        }, 350);

      return () => {
        clearTimeout(timer);
      };

    }, [
      search,
    ]);


    // ==================================================
    // CATEGORY
    // ==================================================

    useEffect(() => {

      setFilters(
        previous => ({
          ...previous,

          categoryId:
            params.categoryId,
        }),
      );

      setVisibleCount(
        PAGE_SIZE,
      );

    }, [
      params.categoryId,
    ]);


    // ==================================================
    // MAP GRAPHQL PROVIDER
    // ==================================================

    const mapProvider =
      useCallback(
        (
          provider:
            GraphQLProvider,
        ): RecommendedProvider => {

          return {

            id:
              String(
                provider.id,
              ),

            name:
              provider.businessName,

            category:
              'Service Provider',

            rating:
              provider.averageRating ??
              0,

            reviewCount:
              provider.totalReviews ??
              0,

            hourlyRate:
              provider.hourlyRate ??
              0,

            distance:
              0,

            image:
              provider.profileImageUrl ??
              '',

            verified:
              provider.approvalStatus ===
              'approved',

          };

        },
        [],
      );


    // ==================================================
    // LOAD PROVIDERS
    // ==================================================

    const loadProviders =
      useCallback(
        async () => {

          try {

            setError(false);

            setLoading(true);

            const response =
              await graphqlProviderApi.getProviders(
                params.categoryId,
              );

            const mappedProviders =
              response.map(
                provider =>
                  mapProvider(
                    provider,
                  ),
              );

            setAllProviders(
              mappedProviders,
            );

          } catch (err) {

            console.error(
              '[PROVIDER SEARCH] Failed to load providers:',
              err,
            );

            setAllProviders(
              [],
            );

            setError(true);

          } finally {

            setLoading(false);

          }

        },
        [
          mapProvider,
          params.categoryId,
        ],
      );


    // ==================================================
    // INITIAL LOAD
    // ==================================================

    useEffect(() => {

      loadProviders();

    }, [
      loadProviders,
    ]);


    // ==================================================
    // FILTER + SEARCH + SORT
    // ==================================================

    const filteredProviders =
      useMemo(() => {

        let result =
          [
            ...allProviders,
          ];


        // ----------------------------------------------
        // SEARCH
        // ----------------------------------------------

        const query =
          debouncedSearch
            .toLowerCase()
            .trim();

        if (
          query.length > 0
        ) {

          result =
            result.filter(
              provider => {

                return (
                  provider.name
                    .toLowerCase()
                    .includes(query) ||

                  provider.category
                    .toLowerCase()
                    .includes(query)
                );

              },
            );
        }


        // ----------------------------------------------
        // MIN RATING
        // ----------------------------------------------

        if (
          filters.minRating !==
          undefined
        ) {

          result =
            result.filter(
              provider =>
                provider.rating >=
                filters.minRating!,
            );

        }


        // ----------------------------------------------
        // MIN PRICE
        // ----------------------------------------------

        if (
          filters.minPrice !==
          undefined
        ) {

          result =
            result.filter(
              provider =>
                provider.hourlyRate >=
                filters.minPrice!,
            );

        }


        // ----------------------------------------------
        // MAX PRICE
        // ----------------------------------------------

        if (
          filters.maxPrice !==
          undefined
        ) {

          result =
            result.filter(
              provider =>
                provider.hourlyRate <=
                filters.maxPrice!,
            );

        }


        // ----------------------------------------------
        // APPROVED PROVIDERS
        // ----------------------------------------------

        if (
          filters.availableOnly
        ) {

          result =
            result.filter(
              provider =>
                provider.verified,
            );

        }


        // ----------------------------------------------
        // SORT
        // ----------------------------------------------

        switch (
          sort
        ) {

          case 'rating':

            result.sort(
              (
                first,
                second,
              ) =>
                second.rating -
                first.rating,
            );

            break;


          case 'price_low':

            result.sort(
              (
                first,
                second,
              ) =>
                first.hourlyRate -
                second.hourlyRate,
            );

            break;


          case 'price_high':

            result.sort(
              (
                first,
                second,
              ) =>
                second.hourlyRate -
                first.hourlyRate,
            );

            break;


          case 'recommended':

          default:

            result.sort(
              (
                first,
                second,
              ) => {

                if (
                  first.verified !==
                  second.verified
                ) {

                  return second.verified
                    ? 1
                    : -1;

                }

                if (
                  first.rating !==
                  second.rating
                ) {

                  return (
                    second.rating -
                    first.rating
                  );

                }

                return (
                  second.reviewCount -
                  first.reviewCount
                );

              },
            );

            break;

        }


        return result;

      }, [
        allProviders,
        debouncedSearch,
        filters,
        sort,
      ]);


    // ==================================================
    // DISPLAYED PROVIDERS
    // ==================================================

    const displayedProviders =
      useMemo(
        () =>
          filteredProviders.slice(
            0,
            visibleCount,
          ),
        [
          filteredProviders,
          visibleCount,
        ],
      );


    // ==================================================
    // HAS MORE
    // ==================================================

    const hasMore =
      visibleCount <
      filteredProviders.length;


    // ==================================================
    // APPLY FILTERS
    // ==================================================

    const handleApplyFilters =
      useCallback(
        (
          newFilters:
            ProviderFilters,
        ) => {

          Keyboard.dismiss();

          setFilters(
            newFilters,
          );

          setVisibleCount(
            PAGE_SIZE,
          );

        },
        [],
      );


    // ==================================================
    // RESET FILTERS
    // ==================================================

    const handleResetFilters =
      useCallback(
        () => {

          setFilters({
            categoryId:
              params.categoryId,
          });

          setVisibleCount(
            PAGE_SIZE,
          );

        },
        [
          params.categoryId,
        ],
      );


    // ==================================================
    // REFRESH
    // ==================================================

    const handleRefresh =
      useCallback(
        async () => {

          try {

            setRefreshing(
              true,
            );

            setVisibleCount(
              PAGE_SIZE,
            );

            await loadProviders();

          } finally {

            setRefreshing(
              false,
            );

          }

        },
        [
          loadProviders,
        ],
      );


    // ==================================================
    // LOAD MORE
    // ==================================================

    const handleLoadMore =
      useCallback(
        () => {

          if (
            !hasMore
          ) {

            return;

          }

          setVisibleCount(
            previous =>
              previous +
              PAGE_SIZE,
          );

        },
        [
          hasMore,
        ],
      );


    // ==================================================
    // SORT
    // ==================================================

    const handleSortChange =
      useCallback(
        () => {

          Keyboard.dismiss();

          const options:
            SortOption[] = [
              'recommended',
              'rating',
              'price_low',
              'price_high',
            ];

          const currentIndex =
            options.indexOf(
              sort,
            );

          const nextIndex =
            (
              currentIndex +
              1
            ) %
            options.length;

          setSort(
            options[
              nextIndex
            ],
          );

          setVisibleCount(
            PAGE_SIZE,
          );

        },
        [
          sort,
        ],
      );


    // ==================================================
    // PROVIDER DETAILS
    // ==================================================

    const handleProviderPress =
      useCallback(
        (
          provider:
            RecommendedProvider,
        ) => {

          navigation.navigate(
            'ProviderDetails',
            {
              providerId:
                provider.id,
            },
          );

        },
        [
          navigation,
        ],
      );


    // ==================================================
    // CLEAR SEARCH
    // ==================================================

    const handleClearSearch =
      useCallback(
        () => {

          setSearch('');

          setDebouncedSearch('');

          setVisibleCount(
            PAGE_SIZE,
          );

        },
        [],
      );


    // ==================================================
    // ACTIVE FILTER COUNT
    // ==================================================

    const activeFilterCount =
      useMemo(() => {

        let count = 0;


        if (
          filters.city
        ) {

          count++;

        }


        if (
          filters.minRating !==
          undefined
        ) {

          count++;

        }


        if (
          filters.minPrice !==
          undefined
        ) {

          count++;

        }


        if (
          filters.maxPrice !==
          undefined
        ) {

          count++;

        }


        if (
          filters.availabilityDate
        ) {

          count++;

        }


        if (
          filters.availableOnly
        ) {

          count++;

        }


        return count;

      }, [
        filters,
      ]);


    // ==================================================
    // SORT LABEL
    // ==================================================

    const sortLabel =
      useMemo(() => {

        switch (
          sort
        ) {

          case 'rating':
            return 'Top Rated';

          case 'price_low':
            return 'Lowest Price';

          case 'price_high':
            return 'Highest Price';

          default:
            return 'Recommended';

        }

      }, [
        sort,
      ]);


    // ==================================================
    // INITIAL LOADING
    // ==================================================

    if (
      loading &&
      allProviders.length === 0
    ) {

      return (
        <SafeAreaView
          style={
            styles.container
          }
        >

          <View
            style={
              styles.loadingContainer
            }
          >

            <ActivityIndicator
              size="large"
              color={
                colors.primary
              }
            />

            <Text
              style={
                styles.loadingText
              }
            >
              Finding service providers...
            </Text>

          </View>

        </SafeAreaView>
      );

    }


  
    if (
      error &&
      allProviders.length === 0
    ) {

      return (
        <SafeAreaView
          style={
            styles.container
          }
        >

          <View
            style={
              styles.errorContainer
            }
          >

            <Text
              style={
                styles.errorIcon
              }
            >
              ⚠️
            </Text>

            <Text
              style={
                styles.errorTitle
              }
            >
              Unable to load providers
            </Text>

            <Text
              style={
                styles.errorMessage
              }
            >
              Something went wrong while
              finding service providers.
            </Text>

            <TouchableOpacity
              style={
                styles.retryButton
              }
              onPress={
                loadProviders
              }
            >

              <Text
                style={
                  styles.retryText
                }
              >
                Try Again
              </Text>

            </TouchableOpacity>

          </View>

        </SafeAreaView>
      );

    }



    if (
      !loading &&
      filteredProviders.length === 0
    ) {

      return (
        <SafeAreaView
          style={
            styles.container
          }
        >

          <View
            style={
              styles.emptyContainer
            }
          >

            <Text
              style={
                styles.emptyIcon
              }
            >
              🔍
            </Text>

            <Text
              style={
                styles.emptyTitle
              }
            >
              No providers found
            </Text>

            <Text
              style={
                styles.emptyMessage
              }
            >
              Try changing your search or
              filters to find more service
              providers.
            </Text>

            <TouchableOpacity
              style={
                styles.clearButton
              }
              onPress={() => {

                handleClearSearch();

                handleResetFilters();

              }}
            >

              <Text
                style={
                  styles.clearButtonText
                }
              >
                Clear Search & Filters
              </Text>

            </TouchableOpacity>

          </View>

          <ProviderFilterSheet
            visible={
              filterVisible
            }
            filters={
              filters
            }
            onApply={
              handleApplyFilters
            }
            onClose={() =>
              setFilterVisible(
                false,
              )
            }
            onReset={
              handleResetFilters
            }
          />

        </SafeAreaView>
      );

    }


    return (
      <SafeAreaView
        style={
          styles.container
        }
      >


        <View
          style={
            styles.header
          }
        >

          <Text
            style={
              styles.title
            }
          >
            {
              params.categoryName ??
              'Service Providers'
            }
          </Text>

          <Text
            style={
              styles.subtitle
            }
          >
            Find the right professional
            for you
          </Text>

        </View>


        <View
          style={
            styles.searchContainer
          }
        >

          <Text
            style={
              styles.searchIcon
            }
          >
            🔍
          </Text>

          <TextInput
            value={
              search
            }
            onChangeText={
              setSearch
            }
            placeholder="Search providers..."
            placeholderTextColor={
              colors.textMuted
            }
            style={
              styles.searchInput
            }
            returnKeyType="search"
            autoCorrect={
              false
            }
          />

          {search.length > 0 && (

            <TouchableOpacity
              onPress={
                handleClearSearch
              }
            >

              <Text
                style={
                  styles.clearIcon
                }
              >
                ✕
              </Text>

            </TouchableOpacity>

          )}

        </View>



        <View
          style={
            styles.filterRow
          }
        >

          <TouchableOpacity
            style={
              styles.sortButton
            }
            activeOpacity={
              0.75
            }
            onPress={
              handleSortChange
            }
          >

            <Text
              style={
                styles.sortIcon
              }
            >
              ⇅
            </Text>

            <Text
              style={
                styles.sortText
              }
            >
              {
                sortLabel
              }
            </Text>

          </TouchableOpacity>


          <TouchableOpacity
            activeOpacity={
              0.75
            }
            onPress={() =>
              setFilterVisible(
                true,
              )
            }
            style={{
              minHeight:
                40,

              paddingHorizontal:
                14,

              borderRadius:
                20,

              backgroundColor:
                activeFilterCount >
                0
                  ? colors.primary
                  : '#FFFFFF',

              borderWidth:
                activeFilterCount >
                0
                  ? 0
                  : 1,

              borderColor:
                colors.border,

              justifyContent:
                'center',

              alignItems:
                'center',
            }}
          >

            <Text
              style={{
                color:
                  activeFilterCount >
                  0
                    ? '#FFFFFF'
                    : colors.text,

                fontSize:
                  13,

                fontWeight:
                  '700',
              }}
            >
              Filters
              {
                activeFilterCount >
                0
                  ? ` (${activeFilterCount})`
                  : ''
              }
            </Text>

          </TouchableOpacity>


          <View
            style={
              styles.resultCount
            }
          >

            <Text
              style={
                styles.resultCountText
              }
            >
              {
                filteredProviders.length
              }{' '}
              providers
            </Text>

          </View>

        </View>


        {activeFilterCount > 0 && (

          <View
            style={{
              paddingHorizontal:
                16,

              paddingBottom:
                8,

              flexDirection:
                'row',

              justifyContent:
                'space-between',

              alignItems:
                'center',
            }}
          >

            <Text
              style={{
                color:
                  colors.textSecondary,

                fontSize:
                  12,

                flex: 1,
              }}
            >
              {
                activeFilterCount
              }{' '}
              filter
              {
                activeFilterCount ===
                1
                  ? ''
                  : 's'
              }{' '}
              applied
            </Text>

            <TouchableOpacity
              activeOpacity={
                0.7
              }
              onPress={
                handleResetFilters
              }
            >

              <Text
                style={{
                  color:
                    colors.primary,

                  fontSize:
                    12,

                  fontWeight:
                    '700',
                }}
              >
                Clear filters
              </Text>

            </TouchableOpacity>

          </View>

        )}



        <FlatList
          data={
            displayedProviders
          }

          keyExtractor={
            item =>
              item.id
          }

          renderItem={({
            item,
          }) => (

            <ProviderCard
              provider={
                item
              }
              onPress={
                handleProviderPress
              }
            />

          )}

          contentContainerStyle={
            styles.listContent
          }

          showsVerticalScrollIndicator={
            false
          }

          keyboardShouldPersistTaps="handled"

          refreshControl={
            <RefreshControl
              refreshing={
                refreshing
              }
              onRefresh={
                handleRefresh
              }
              tintColor={
                colors.primary
              }
            />
          }

          onEndReached={
            handleLoadMore
          }

          onEndReachedThreshold={
            0.5
          }

          ListFooterComponent={
            hasMore ? (

              <View
                style={
                  styles.footerLoader
                }
              >

                <Text
                  style={
                    styles.footerLoaderText
                  }
                >
                  Scroll for more providers
                </Text>

              </View>

            ) : null
          }

        />


        {/* ========================================== */}
        {/* FILTER SHEET */}
        {/* ========================================== */}

        <ProviderFilterSheet
          visible={
            filterVisible
          }
          filters={
            filters
          }
          onApply={
            handleApplyFilters
          }
          onClose={() =>
            setFilterVisible(
              false,
            )
          }
          onReset={
            handleResetFilters
          }
        />

      </SafeAreaView>
    );
  };


export default ProviderSearchScreen;