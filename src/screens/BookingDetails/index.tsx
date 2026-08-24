import React, {
  useCallback,
  useMemo,
  useState,
} from 'react';
import { formatPrice } from '../../utils/currency';
import {
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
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


  /*
   * ==================================================
   * REAL BACKEND API
   * ==================================================
   *
   * GET /api/v1/bookings
   *
   * No mock data is used.
   */

  const {
    data: apiBookings,
    isLoading: apiLoading,
    isFetching,
    error: apiError,
    refetch,
  } = useGetBookingsQuery();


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
   * ==================================================
   * BOOKINGS
   * ==================================================
   */

  const bookings: RecentBooking[] =
    apiBookings ?? [];


  /*
   * ==================================================
   * FILTER
   * ==================================================
   */

  const filteredBookings =
    useMemo(
      () => {
        return bookings.filter(
          (
            booking: RecentBooking,
          ) =>
            matchesFilter(
              booking.status as BookingStatus,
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
   * ==================================================
   * REFRESH
   * ==================================================
   */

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


  /*
   * ==================================================
   * BOOKING DETAILS
   * ==================================================
   */

  const handleBookingPress =
    useCallback(
      (
        booking: RecentBooking,
      ) => {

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
   * ==================================================
   * EMPTY STATE
   * ==================================================
   */

  const renderEmpty =
    useCallback(
      () => {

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

      },
      [selectedFilter],
    );


  /*
   * ==================================================
   * ERROR
   * ==================================================
   */

  const hasError =
    Boolean(apiError);


  /*
   * ==================================================
   * RENDER
   * ==================================================
   */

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

        <View>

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

      </View>


      {/* FILTERS */}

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


      {/* CONTENT */}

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

        {/* LOADING */}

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

          /* ERROR */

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
              Unable to load bookings
            </Text>


            <Text
              style={
                styles.errorText
              }
            >
              Something went wrong while
              loading your bookings.
            </Text>


            <TouchableOpacity
              activeOpacity={
                0.8
              }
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

          /* EMPTY */

          renderEmpty()


        ) : (

          /* BOOKINGS */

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


/*
 * ==================================================
 * LOCAL STYLES
 * ==================================================
 *
 * Kept inside this screen intentionally.
 * No ./style.ts dependency.
 */

const styles =
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor: '#F8FAFC',
    },


    header: {
      paddingHorizontal: 20,
      paddingTop: 18,
      paddingBottom: 16,
      backgroundColor: '#FFFFFF',
    },


    title: {
      fontSize: 24,
      fontWeight: '700',
      color: '#111827',
    },


    subtitle: {
      marginTop: 4,
      fontSize: 14,
      color: '#6B7280',
    },


    filterContainer: {
      paddingHorizontal: 16,
      paddingVertical: 14,
      gap: 10,
      backgroundColor: '#FFFFFF',
    },


    filterButton: {
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: '#E5E7EB',
      backgroundColor: '#FFFFFF',
      marginRight: 8,
    },


    selectedFilter: {
      backgroundColor:
        colors.primary,
      borderColor:
        colors.primary,
    },


    filterText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#6B7280',
    },


    selectedFilterText: {
      color: '#FFFFFF',
    },


    content: {
      flexGrow: 1,
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 30,
    },


    loading: {
      flex: 1,
      minHeight: 300,
      alignItems: 'center',
      justifyContent: 'center',
    },


    loadingText: {
      marginTop: 12,
      fontSize: 14,
      color: '#6B7280',
    },


    fetching: {
      paddingVertical: 16,
      alignItems: 'center',
      justifyContent: 'center',
    },


    emptyContainer: {
      flex: 1,
      minHeight: 350,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 30,
    },


    emptyIcon: {
      fontSize: 42,
      marginBottom: 16,
    },


    emptyTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: '#111827',
      marginBottom: 8,
    },


    emptyText: {
      fontSize: 14,
      lineHeight: 21,
      textAlign: 'center',
      color: '#6B7280',
    },


    errorContainer: {
      flex: 1,
      minHeight: 350,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 30,
    },


    errorIcon: {
      fontSize: 38,
      marginBottom: 14,
    },


    errorTitle: {
      fontSize: 19,
      fontWeight: '700',
      color: '#111827',
      textAlign: 'center',
      marginBottom: 8,
    },


    errorText: {
      fontSize: 14,
      lineHeight: 21,
      textAlign: 'center',
      color: '#6B7280',
      marginBottom: 20,
    },


    retryButton: {
      minWidth: 120,
      paddingHorizontal: 22,
      paddingVertical: 12,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor:
        colors.primary,
    },


    retryText: {
      fontSize: 14,
      fontWeight: '700',
      color: '#FFFFFF',
    },

  });


export default BookingScreen;