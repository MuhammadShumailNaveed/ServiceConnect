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
): boolean => {
  return (
    status === 'pending' ||
    status === 'accepted' ||
    status === 'confirmed'
  );
};

const matchesFilter = (
  status: BookingStatus,
  filter: BookingFilter,
): boolean => {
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

  const {
    data: apiBookings,
    isLoading: apiLoading,
    isFetching,
    error: apiError,
    refetch,
  } = useGetBookingsQuery();

  const bookings =
    useMemo<RecentBooking[]>(
      () => apiBookings ?? [],
      [apiBookings],
    );

  /*
   * FILTER BOOKINGS
   */
  const filteredBookings =
    useMemo<RecentBooking[]>(
      () => {
        return bookings.filter(
          (
            booking: RecentBooking,
          ) =>
            matchesFilter(
              booking.status,
              selectedFilter,
            ),
        );
      },
      [
        bookings,
        selectedFilter,
      ],
    );

  /*
   * REFRESH BOOKINGS
   */
  const handleRefresh =
    useCallback(
      async (): Promise<void> => {
        setRefreshing(true);

        try {
          await refetch();
        } finally {
          setRefreshing(false);
        }
      },
      [refetch],
    );

  /*
   * OPEN BOOKING DETAILS
   */
  const handleBookingPress =
    useCallback(
      (
        booking: RecentBooking,
      ): void => {
        navigation.navigate(
          'BookingDetails',
          {
            bookingId:
              booking.id,
          },
        );
      },
      [navigation],
    );

  /*
   * EMPTY STATE
   */
  const renderEmpty =
    useCallback(() => {
      const labels: Record<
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
    }, [
      selectedFilter,
    ]);

  const hasError =
    Boolean(apiError);

  return (
    <SafeAreaView
      style={
        styles.container
      }
    >
      {/* Header */}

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

      {/* Filters */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={
          false
        }
        style={
          styles.filterScroll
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
        {/* Initial loading */}

        {apiLoading ? (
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
          /* Error */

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
          /* Empty */

          renderEmpty()
        ) : (
          /* Bookings */

          <>
            {filteredBookings.map(
              (
                booking: RecentBooking,
              ) => (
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