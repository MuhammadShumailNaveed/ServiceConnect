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
  useSearchProvidersQuery,
} from '../../api/endpoints/providerApi';

import {
  RecommendedProvider,
} from '../../types/home';

import ProviderCard from '../../components/ProviderCard';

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
  | 'distance'
  | 'price_low'
  | 'price_high';


// ======================================================
// CONSTANTS
// ======================================================

const PAGE_SIZE = 20;


// ======================================================
// SCREEN
// ======================================================

const ProviderSearchScreen = () => {

  // ====================================================
  // NAVIGATION
  // ====================================================

  const navigation =
    useNavigation<NavigationProp>();

  const route =
    useRoute<ProviderSearchRouteProp>();


  // ====================================================
  // ROUTE PARAMS
  // ====================================================

  const params =
    route.params ?? {};


  // ====================================================
  // SEARCH
  // ====================================================

  const [
    search,
    setSearch,
  ] = useState('');

  const [
    debouncedSearch,
    setDebouncedSearch,
  ] = useState('');


  // ====================================================
  // PAGINATION
  // ====================================================

  const [
    page,
    setPage,
  ] = useState(1);


  // ====================================================
  // SORT
  // ====================================================

  const [
    sort,
    setSort,
  ] = useState<SortOption>(
    'recommended',
  );


  // ====================================================
  // REFRESH
  // ====================================================

  const [
    refreshing,
    setRefreshing,
  ] = useState(false);


  // ====================================================
  // PROVIDERS
  // ====================================================

  const [
    allProviders,
    setAllProviders,
  ] = useState<
    RecommendedProvider[]
  >([]);


  // ====================================================
  // DEBOUNCE SEARCH
  // ====================================================

  useEffect(() => {
    const timer =
      setTimeout(() => {

        setDebouncedSearch(
          search.trim(),
        );

        setPage(1);

        setAllProviders([]);

      }, 400);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);


  // ====================================================
  // RESET CATEGORY
  // ====================================================

  useEffect(() => {

    setPage(1);

    setAllProviders([]);

  }, [params.categoryId]);


  // ====================================================
  // API
  // ====================================================

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } =
    useSearchProvidersQuery({
      search:
        debouncedSearch.length > 0
          ? debouncedSearch
          : undefined,

      categoryId:
        params.categoryId,

      sort,

      page,

      limit: PAGE_SIZE,
    });


  // ====================================================
  // MERGE PAGINATION
  // ====================================================

  useEffect(() => {

    if (!data?.data) {
      return;
    }

    // First page replaces the list
    if (page === 1) {

      setAllProviders(
        data.data,
      );

      return;
    }

    // Next pages append unique providers
    setAllProviders(
      previous => {

        const existingIds =
          new Set(
            previous.map(
              provider =>
                provider.id,
            ),
          );

        const newProviders =
          data.data.filter(
            provider =>
              !existingIds.has(
                provider.id,
              ),
          );

        return [
          ...previous,
          ...newProviders,
        ];
      },
    );

  }, [
    data,
    page,
  ]);


  // ====================================================
  // REFRESH
  // ====================================================

  const handleRefresh =
    useCallback(
      async () => {

        try {

          setRefreshing(true);

          setPage(1);

          setAllProviders([]);

          await refetch();

        } finally {

          setRefreshing(false);

        }

      },
      [refetch],
    );


  // ====================================================
  // LOAD MORE
  // ====================================================

  const handleLoadMore =
    useCallback(
      () => {

        if (
          isFetching ||
          !data?.pagination
            ?.hasNextPage
        ) {
          return;
        }

        setPage(
          previous =>
            previous + 1,
        );

      },
      [
        isFetching,
        data?.pagination
          ?.hasNextPage,
      ],
    );


  // ====================================================
  // SORT
  // ====================================================

  const handleSortChange = (
    value: SortOption,
  ) => {

    Keyboard.dismiss();

    setSort(value);

    setPage(1);

    setAllProviders([]);

  };


  // ====================================================
  // PROVIDER DETAILS
  // ====================================================

  const handleProviderPress = (
    provider: RecommendedProvider,
  ) => {

    navigation.navigate(
      'ProviderDetails',
      {
        providerId:
          provider.id,
      },
    );

  };


  // ====================================================
  // SORT LABEL
  // ====================================================

  const sortLabel =
    useMemo(() => {

      switch (sort) {

        case 'rating':
          return 'Top Rated';

        case 'distance':
          return 'Nearest';

        case 'price_low':
          return 'Lowest Price';

        case 'price_high':
          return 'Highest Price';

        default:
          return 'Recommended';

      }

    }, [sort]);


  // ====================================================
  // INITIAL LOADING
  // ====================================================

  if (isLoading) {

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


  // ====================================================
  // ERROR
  // ====================================================

  if (
    isError &&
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
            onPress={() =>
              refetch()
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


  // ====================================================
  // EMPTY
  // ====================================================

  const isEmpty =
    !isLoading &&
    !isFetching &&
    allProviders.length === 0;


  if (isEmpty) {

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

              setSearch('');

              setDebouncedSearch('');

              setPage(1);

              setAllProviders([]);

            }}
          >

            <Text
              style={
                styles.clearButtonText
              }
            >
              Clear Search
            </Text>

          </TouchableOpacity>

        </View>

      </SafeAreaView>
    );
  }


  // ====================================================
  // MAIN UI
  // ====================================================

  return (
    <SafeAreaView
      style={
        styles.container
      }
    >

      {/* HEADER */}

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
          {params.categoryName ??
            'Service Providers'}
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


      {/* SEARCH */}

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
          value={search}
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
          autoCorrect={false}
        />

        {search.length > 0 && (
          <TouchableOpacity
            onPress={() => {

              setSearch('');

              setDebouncedSearch('');

              setPage(1);

              setAllProviders([]);

            }}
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


      {/* SORT */}

      <View
        style={
          styles.filterRow
        }
      >

        <TouchableOpacity
          style={
            styles.sortButton
          }
          onPress={() => {

            const options:
              SortOption[] = [
                'recommended',
                'rating',
                'distance',
                'price_low',
                'price_high',
              ];

            const currentIndex =
              options.indexOf(sort);

            const nextIndex =
              (currentIndex + 1) %
              options.length;

            handleSortChange(
              options[nextIndex],
            );

          }}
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
            {sortLabel}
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
            {data?.pagination?.total ??
              allProviders.length}{' '}
            providers
          </Text>

        </View>

      </View>


      {/* PROVIDERS */}

      <FlatList
        data={
          allProviders
        }

        keyExtractor={
          item =>
            item.id
        }

        renderItem={({
          item,
        }) => (
          <ProviderCard
            provider={item}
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
          isFetching &&
          page > 1 ? (
            <View
              style={
                styles.footerLoader
              }
            >

              <ActivityIndicator
                size="small"
                color={
                  colors.primary
                }
              />

              <Text
                style={
                  styles.footerLoaderText
                }
              >
                Loading more...
              </Text>

            </View>
          ) : null
        }
      />

    </SafeAreaView>
  );
};


export default ProviderSearchScreen;