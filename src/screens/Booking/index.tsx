import React, {
  useCallback,
  useMemo,
  useState,
} from 'react';

import {
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useNavigation,
} from '@react-navigation/native';

import type {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import {
  useGetBookingsQuery,
} from '../../api/endpoints/bookingApi';

import BookingCard from '../../components/BookingCard';

import {
  mockBookings,
} from '../../mocks/booking.mock';

import {
  BookingStatus,
} from '../../types/bookings';

import {
  RecentBooking,
} from '../../types/home';

import type {
  RootStackParamList,
} from '../../navigation/types';

import {
  colors,
} from '../../themes/colors';

import { styles } from './style';

type NavigationProp =
  NativeStackNavigationProp<
    RootStackParamList
  >;

type BookingFilter =
  | 'upcoming'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

const FILTERS: {
  key: BookingFilter;
  label: string;
}[] = [
  {
    key: 'upcoming',
    label: 'Upcoming',
  },
  {
    key: 'in_progress',
    label: 'In Progress',
  },
  {
    key: 'completed',
    label: 'Completed',
  },
  {
    key: 'cancelled',
    label: 'Cancelled',
  },
];

const isUpcoming = (
  status: BookingStatus,
) => {
  return (
    status === 'pending' ||
    status === 'accepted' ||
    status === 'confirmed'
  );
};

const matchesFilter = (
  status: BookingStatus,
  filter: BookingFilter,
) => {
  if (filter === 'upcoming') {
    return isUpcoming(status);
  }

  if (filter === 'in_progress') {
    return status === 'in_progress';
  }

  if (filter === 'completed') {
    return status === 'completed';
  }

  return (
    status === 'cancelled' ||
    status === 'rejected'
  );
};

const BookingScreen = () => {
  const navigation =
    useNavigation<NavigationProp>();

  const [
    selectedFilter,
    setSelectedFilter,
  ] = useState<BookingFilter>(
    'upcoming',
  );

  const [
    refreshing,
    setRefreshing,
  ] = useState(false);

  /*
   * Real API hook.
   *
   * Until the backend returns bookings,
   * mock data is used as the fallback.
   */
  const {
    data: apiBookings,
    isLoading: apiLoading,
    isFetching,
    error: apiError,
    refetch,
  } = useGetBookingsQuery();

  const usingMockData =
    !apiBookings ||
    apiBookings.length === 0;

  /*
   * Convert API/mock data into the
   * RecentBooking structure.
   */
  const bookings =
    useMemo<RecentBooking[]>(
      () => {
        /*
         * Use real API data when available.
         */
        if (
          !usingMockData &&
          apiBookings
        ) {
          return apiBookings;
        }

        /*
         * Convert mock booking structure
         * into RecentBooking.
         *
         * `image` is required by RecentBooking,
         * but BookingProvider currently does not
         * contain an image field.
         *
         * Therefore we use an empty string
         * until provider images are available
         * from the real API.
         */
        return mockBookings.map(
          booking => ({
            id: booking.id,

            providerName:
              booking.provider.name,

            serviceName:
              booking.service.name,

            date: booking.date,

            time: booking.time,

            status: booking.status,

            amount: booking.amount,

            image: '',
          }),
        );
      },
      [
        apiBookings,
        usingMockData,
      ],
    );

  const filteredBookings =
    useMemo(() => {
      return bookings.filter(
        booking =>
          matchesFilter(
            booking.status,
            selectedFilter,
          ),
      );
    }, [
      bookings,
      selectedFilter,
    ]);

  const handleRefresh =
    useCallback(
      async () => {
        setRefreshing(true);

        try {
          await refetch();
        } finally {
          setRefreshing(false);
        }
      },
      [refetch],
    );

  const handleBookingPress =
    (booking: RecentBooking) => {
      navigation.navigate(
        'BookingDetails',
        {
          bookingId:
            booking.id,
        },
      );
    };

  const renderEmpty = () => {
    const labels:
      Record<
        BookingFilter,
        string
      > = {
      upcoming:
        'You have no upcoming bookings.',

      in_progress:
        'You have no bookings in progress.',

      completed:
        'You have no completed bookings yet.',

      cancelled:
        'You have no cancelled bookings.',
    };

    return (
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
          📋
        </Text>

        <Text
          style={
            styles.emptyTitle
          }
        >
          No Bookings
        </Text>

        <Text
          style={
            styles.emptyText
          }
        >
          {
            labels[
              selectedFilter
            ]
          }
        </Text>
      </View>
    );
  };

  const hasError =
    Boolean(apiError) &&
    !usingMockData;

  return (
    <SafeAreaView
      style={styles.container}
    >
      {/* Header */}

      <View
        style={styles.header}
      >
        <View>
          <Text
            style={styles.title}
          >
            My Bookings
          </Text>

          <Text
            style={
              styles.subtitle
            }
          >
            Manage your service requests
          </Text>
        </View>
      </View>

      {/* Filters */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={
          false
        }
        contentContainerStyle={
          styles.filterContainer
        }
      >
        {FILTERS.map(
          filter => {
            const selected =
              selectedFilter ===
              filter.key;

            return (
              <TouchableOpacity
                key={
                  filter.key
                }
                activeOpacity={
                  0.8
                }
                onPress={() =>
                  setSelectedFilter(
                    filter.key,
                  )
                }
                style={[
                  styles.filterButton,
                  selected &&
                    styles.selectedFilter,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    selected &&
                      styles.selectedFilterText,
                  ]}
                >
                  {
                    filter.label
                  }
                </Text>
              </TouchableOpacity>
            );
          },
        )}
      </ScrollView>

      {/* Booking List */}

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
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
        contentContainerStyle={
          styles.content
        }
      >
        {/* Loading */}

        {apiLoading &&
        !apiBookings ? (
          <View
            style={
              styles.loading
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
              Loading bookings...
            </Text>
          </View>
        ) : hasError ? (
          /*
           * Error
           */
          <View
            style={
              styles.errorContainer
            }
          >
            <Text
              style={
                styles.errorTitle
              }
            >
              Unable to load bookings
            </Text>

            <Text
              style={
                styles.errorText
              }
            >
              Something went wrong
              while loading your
              bookings.
            </Text>

            <TouchableOpacity
              onPress={() =>
                refetch()
              }
              style={
                styles.retryButton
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
        ) : filteredBookings.length ===
          0 ? (
          /*
           * Empty
           */
          renderEmpty()
        ) : (
          /*
           * Bookings
           */
          <>
            {filteredBookings.map(
              booking => (
                <BookingCard
                  key={
                    booking.id
                  }
                  booking={
                    booking
                  }
                  onPress={
                    handleBookingPress
                  }
                />
              ),
            )}

            {isFetching &&
              !refreshing && (
                <View
                  style={
                    styles.fetching
                  }
                >
                  <ActivityIndicator
                    size="small"
                    color={
                      colors.primary
                    }
                  />
                </View>
              )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default BookingScreen;