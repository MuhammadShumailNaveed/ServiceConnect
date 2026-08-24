import React, {
  useEffect,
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

import type {
  CompositeNavigationProp,
} from '@react-navigation/native';

import type {
  BottomTabNavigationProp,
} from '@react-navigation/bottom-tabs';

import {
  styles,
} from './style';

import {
  colors,
} from '../../themes/colors';

import {
  homeRepository,
} from '../../services/homeRepositories';

import {
  apiClient,
} from '../../api/client';

import type {
  RecentBooking,
  RecommendedProvider,
  ServiceCategory,
} from '../../types/home';

import type {
  AppStackParamList,
  AppTabParamList,
} from '../../navigation/types';


type NavigationProp =
  CompositeNavigationProp<
    BottomTabNavigationProp<
      AppTabParamList
    >,
    NativeStackNavigationProp<
      AppStackParamList
    >
  >;


// ======================================================
// HELPERS
// ======================================================

const formatRs = (
  value: number,
): string => {
  const amount =
    Number.isFinite(value)
      ? Math.round(value)
      : 0;

  return `Rs ${amount.toLocaleString(
    'en-PK',
  )}`;
};


const getCategoryIcon = (
  category: ServiceCategory,
): string => {

  if (
    category.icon &&
    category.icon.trim().length > 0
  ) {
    return category.icon;
  }

  const name =
    category.name
      .toLowerCase();

  if (
    name.includes('plumb')
  ) {
    return '🔧';
  }

  if (
    name.includes('electric')
  ) {
    return '⚡';
  }

  if (
    name.includes('clean')
  ) {
    return '✨';
  }

  if (
    name.includes('hvac') ||
    name.includes('air') ||
    name.includes('ac')
  ) {
    return '❄️';
  }

  if (
    name.includes('paint')
  ) {
    return '🎨';
  }

  if (
    name.includes('carpent')
  ) {
    return '🪚';
  }

  if (
    name.includes('garden')
  ) {
    return '🌱';
  }

  if (
    name.includes('moving')
  ) {
    return '📦';
  }

  if (
    name.includes('repair')
  ) {
    return '🛠️';
  }

  return '🔧';
};


// ======================================================
// SCREEN
// ======================================================

const HomeScreen = () => {

  const navigation =
    useNavigation<NavigationProp>();


  // ====================================================
  // NOTIFICATIONS
  // ====================================================

  const [
    unreadNotifications,
    setUnreadNotifications,
  ] = useState(0);


  const loadUnreadNotifications =
    async () => {

      try {

        const response =
          await apiClient.get(
            '/notifications',
          );

        const raw =
          Array.isArray(
            response?.data?.notifications,
          )
            ? response.data.notifications
            : Array.isArray(
                response?.data,
              )
              ? response.data
              : Array.isArray(
                  response?.data?.data,
                )
                ? response.data.data
                : [];

        const unread =
          raw.filter(
            (item: any) =>
              !(
                item?.is_read ??
                item?.isRead ??
                item?.read ??
                false
              ),
          ).length;

        setUnreadNotifications(
          unread,
        );

      } catch {
        setUnreadNotifications(0);
      }
    };


  // ====================================================
  // HOME DATA
  // ====================================================

  const [
    categories,
    setCategories,
  ] = useState<
    ServiceCategory[]
  >([]);

  const [
    providers,
    setProviders,
  ] = useState<
    RecommendedProvider[]
  >([]);

  const [
    bookings,
    setBookings,
  ] = useState<
    RecentBooking[]
  >([]);


  // ====================================================
  // UI
  // ====================================================

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    refreshing,
    setRefreshing,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState(false);


  // ====================================================
  // LOAD DATA
  // ====================================================

  const loadHomeData =
    async () => {

      try {

        setLoading(true);
        setError(false);

        const [
          categoriesData,
          providersData,
          bookingsData,
        ] =
          await Promise.all([
            homeRepository
              .getCategories(),

            homeRepository
              .getRecommendedProviders(),

            homeRepository
              .getRecentBookings(),
          ]);

        setCategories(
          categoriesData,
        );

        setProviders(
          providersData,
        );

        setBookings(
          bookingsData,
        );

      } catch (loadError) {

        console.error(
          '[HOME] Failed to load:',
          loadError,
        );

        setError(true);

      } finally {

        setLoading(false);

      }
    };


  // ====================================================
  // REFRESH
  // ====================================================

  const handleRefresh =
    async () => {

      try {

        setRefreshing(true);

        setError(false);

        await Promise.all([
          loadHomeData(),
          loadUnreadNotifications(),
        ]);

      } finally {

        setRefreshing(false);

      }
    };


  // ====================================================
  // INITIAL LOAD
  // ====================================================

  useEffect(() => {

    loadHomeData();

    loadUnreadNotifications();

  }, []);


  // ====================================================
  // NAVIGATION
  // ====================================================

  const handleSearchPress =
    () => {

      navigation.navigate(
        'ProviderSearch',
      );

    };


  const handleCategoryPress =
    (
      category: ServiceCategory,
    ) => {

      navigation.navigate(
        'ProviderSearch',
        {
          categoryId:
            category.id,

          categoryName:
            category.name,
        },
      );

    };


  const handleProviderPress =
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

    };


  const handleBookingPress =
    (
      booking:
        RecentBooking,
    ) => {

      navigation.navigate(
        'BookingDetails',
        {
          bookingId:
            booking.id,
        },
      );

    };


  // ====================================================
  // LOADING
  // ====================================================

  if (loading) {

    return (
      <SafeAreaView
        style={
          styles.container
        }
      >
        <View
          style={
            styles.center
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
            Finding the best services
            for you...
          </Text>
        </View>
      </SafeAreaView>
    );

  }


  // ====================================================
  // ERROR
  // ====================================================

  if (error) {

    return (
      <SafeAreaView
        style={
          styles.container
        }
      >
        <ScrollView
          contentContainerStyle={
            styles.center
          }
          refreshControl={
            <RefreshControl
              refreshing={
                refreshing
              }
              onRefresh={
                handleRefresh
              }
            />
          }
        >
          <Text
            style={
              styles.errorTitle
            }
          >
            Something went wrong
          </Text>

          <Text
            style={
              styles.errorText
            }
          >
            We couldn't load your
            services.
          </Text>

          <TouchableOpacity
            activeOpacity={0.8}
            style={
              styles.retryButton
            }
            onPress={
              loadHomeData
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
        </ScrollView>
      </SafeAreaView>
    );

  }


  // ====================================================
  // MAIN
  // ====================================================

  return (
    <SafeAreaView
      style={
        styles.container
      }
    >
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={
          styles.content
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
      >

        {/* HEADER */}

        <View
          style={
            styles.header
          }
        >

          <View
            style={
              styles.headerText
            }
          >
            <Text
              style={
                styles.greeting
              }
            >
              Good morning 👋
            </Text>

            <Text
              style={
                styles.username
              }
            >
              Find a service near you
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate(
                'Notifications',
              )
            }
            style={
              styles.notificationButton
            }
          >

            <Text
              style={
                styles.notificationIcon
              }
            >
              🔔
            </Text>

            {unreadNotifications >
              0 && (
              <View
                style={
                  styles.notificationBadge
                }
              >
                <Text
                  style={
                    styles.notificationBadgeText
                  }
                >
                  {unreadNotifications >
                  99
                    ? '99+'
                    : unreadNotifications}
                </Text>
              </View>
            )}

          </TouchableOpacity>

        </View>


        {/* LOCATION */}

        <TouchableOpacity
          activeOpacity={0.8}
          style={
            styles.locationRow
          }
          onPress={() =>
            navigation.navigate(
              'ProviderSearch',
            )
          }
        >
          <Text
            style={
              styles.locationPin
            }
          >
            📍
          </Text>

          <Text
            style={
              styles.locationText
            }
          >
            Current location
          </Text>
        </TouchableOpacity>


        {/* SEARCH */}

        <TouchableOpacity
          activeOpacity={0.9}
          onPress={
            handleSearchPress
          }
          style={
            styles.searchBox
          }
        >
          <Text
            style={
              styles.searchIcon
            }
          >
            🔍
          </Text>

          <Text
            style={
              styles.searchPlaceholder
            }
          >
            What service do you need?
          </Text>
        </TouchableOpacity>


        {/* CATEGORIES */}

        <View
          style={
            styles.sectionHeader
          }
        >
          <Text
            style={
              styles.sectionTitle
            }
          >
            Service Categories
          </Text>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate(
                'ProviderSearch',
              )
            }
          >
            <Text
              style={
                styles.seeAll
              }
            >
              See all
            </Text>
          </TouchableOpacity>
        </View>


        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={
            false
          }
          contentContainerStyle={
            styles.categoriesContainer
          }
        >

          {categories
            .slice(0, 6)
            .map(category => {

              const icon =
                getCategoryIcon(
                  category,
                );

              return (
                <TouchableOpacity
                  key={
                    category.id
                  }
                  activeOpacity={0.8}
                  onPress={() =>
                    handleCategoryPress(
                      category,
                    )
                  }
                  style={
                    styles.categoryItem
                  }
                >

                  <View
                    style={[
                      styles.categoryIconBox,
                      {
                        backgroundColor:
                          category.color ||
                          '#E8F0FE',
                      },
                    ]}
                  >
                    <Text
                      style={
                        styles.categoryIcon
                      }
                    >
                      {icon}
                    </Text>
                  </View>

                  <Text
                    numberOfLines={1}
                    style={
                      styles.categoryName
                    }
                  >
                    {
                      category.name
                    }
                  </Text>

                </TouchableOpacity>
              );

            })}

        </ScrollView>


        {/* PROVIDERS */}

        <View
          style={
            styles.sectionHeader
          }
        >
          <Text
            style={
              styles.sectionTitle
            }
          >
            Recommended Providers
          </Text>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate(
                'ProviderSearch',
              )
            }
          >
            <Text
              style={
                styles.seeAll
              }
            >
              See all
            </Text>
          </TouchableOpacity>
        </View>


        {providers
          .slice(0, 5)
          .map(provider => (

            <TouchableOpacity
              key={
                provider.id
              }
              activeOpacity={0.85}
              onPress={() =>
                handleProviderPress(
                  provider,
                )
              }
              style={
                styles.providerCard
              }
            >

              <View
                style={
                  styles.providerAvatar
                }
              >
                {provider.image ? (
                  <Text
                    style={
                      styles.providerAvatarText
                    }
                  >
                    {provider.name
                      .charAt(0)
                      .toUpperCase()}
                  </Text>
                ) : (
                  <Text
                    style={
                      styles.providerAvatarText
                    }
                  >
                    {provider.name
                      .charAt(0)
                      .toUpperCase()}
                  </Text>
                )}
              </View>


              <View
                style={
                  styles.providerInfo
                }
              >

                <View
                  style={
                    styles.providerNameRow
                  }
                >
                  <Text
                    numberOfLines={1}
                    style={
                      styles.providerName
                    }
                  >
                    {
                      provider.name
                    }
                  </Text>

                  {provider.verified && (
                    <Text
                      style={
                        styles.verifiedIcon
                      }
                    >
                      ✓
                    </Text>
                  )}
                </View>


                <Text
                  numberOfLines={1}
                  style={
                    styles.providerCategory
                  }
                >
                  {
                    provider.category ||
                    'Service Provider'
                  }
                </Text>


                <View
                  style={
                    styles.ratingRow
                  }
                >
                  <Text
                    style={
                      styles.ratingStar
                    }
                  >
                    ★
                  </Text>

                  <Text
                    style={
                      styles.ratingText
                    }
                  >
                    {provider.rating
                      .toFixed(2)}
                  </Text>

                  <Text
                    style={
                      styles.reviewCount
                    }
                  >
                    ({provider.reviewCount})
                  </Text>

                  <Text
                    style={
                      styles.dot
                    }
                  >
                    •
                  </Text>

                  <Text
                    style={
                      styles.distance
                    }
                  >
                    {
                      Number(
                        provider.distance,
                      ).toFixed(1)
                    }{' '}
                    km
                  </Text>
                </View>

              </View>


              <View
                style={
                  styles.priceContainer
                }
              >
                <Text
                  style={
                    styles.price
                  }
                >
                  {formatRs(
                    provider.hourlyRate,
                  )}
                </Text>

                <Text
                  style={
                    styles.priceUnit
                  }
                >
                  /hr
                </Text>
              </View>

            </TouchableOpacity>

          ))}


        {/* RECENT BOOKINGS */}

        <View
          style={
            styles.sectionHeader
          }
        >
          <Text
            style={
              styles.sectionTitle
            }
          >
            Recent Bookings
          </Text>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate(
                'Bookings',
              )
            }
          >
            <Text
              style={
                styles.seeAll
              }
            >
              See all
            </Text>
          </TouchableOpacity>
        </View>


        {bookings.length ===
        0 ? (
          <View
            style={
              styles.emptyBooking
            }
          >
            <Text
              style={
                styles.emptyBookingIcon
              }
            >
              📋
            </Text>

            <Text
              style={
                styles.emptyBookingText
              }
            >
              No recent bookings
            </Text>
          </View>
        ) : (
          bookings
            .slice(0, 3)
            .map(booking => (

              <TouchableOpacity
                key={
                  booking.id
                }
                activeOpacity={0.85}
                onPress={() =>
                  handleBookingPress(
                    booking,
                  )
                }
                style={
                  styles.recentBookingCard
                }
              >

                <View
                  style={
                    styles.recentBookingIcon
                  }
                >
                  <Text
                    style={
                      styles.recentBookingIconText
                    }
                  >
                    📋
                  </Text>
                </View>

                <View
                  style={
                    styles.recentBookingInfo
                  }
                >
                  <Text
                    numberOfLines={1}
                    style={
                      styles.recentBookingProvider
                    }
                  >
                    {
                      booking.providerName
                    }
                  </Text>

                  <Text
                    numberOfLines={1}
                    style={
                      styles.recentBookingService
                    }
                  >
                    {
                      booking.serviceName
                    }
                  </Text>

                  <Text
                    style={
                      styles.recentBookingDate
                    }
                  >
                    {booking.date}
                    {' • '}
                    {booking.time}
                  </Text>
                </View>

                <View
                  style={
                    styles.recentBookingRight
                  }
                >
                  <Text
                    style={
                      styles.recentBookingAmount
                    }
                  >
                    {formatRs(
                      booking.amount,
                    )}
                  </Text>

                  <Text
                    style={
                      styles.recentBookingStatus
                    }
                  >
                    {
                      booking.status
                    }
                  </Text>
                </View>

              </TouchableOpacity>

            ))
        )}

      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;