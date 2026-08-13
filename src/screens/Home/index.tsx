import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { styles } from './style';
import { colors } from '../../themes/colors';
import { homeRepository } from '../../services/homeRepositories';

import {
  RecentBooking,
  RecommendedProvider,
  ServiceCategory,
} from '../../types/home';

const HomeScreen = () => {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [providers, setProviders] = useState<RecommendedProvider[]>([]);
  const [bookings, setBookings] = useState<RecentBooking[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  /**
   * Initial home data loading
   */
  const loadHomeData = async () => {
    try {
      setLoading(true);
      setError(false);

      const [
        categoriesData,
        providersData,
        bookingsData,
      ] = await Promise.all([
        homeRepository.getCategories(),
        homeRepository.getRecommendedProviders(),
        homeRepository.getRecentBookings(),
      ]);

      setCategories(categoriesData);
      setProviders(providersData);
      setBookings(bookingsData);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Pull-to-refresh
   */
  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      setError(false);

      const [
        categoriesData,
        providersData,
        bookingsData,
      ] = await Promise.all([
        homeRepository.getCategories(),
        homeRepository.getRecommendedProviders(),
        homeRepository.getRecentBookings(),
      ]);

      setCategories(categoriesData);
      setProviders(providersData);
      setBookings(bookingsData);
    } catch {
      setError(true);
    } finally {
      setRefreshing(false);
    }
  };

  /**
   * Load home data when screen mounts
   */
  useEffect(() => {
    loadHomeData();
  }, []);

  /**
   * Initial loading state
   */
  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />

          <Text style={styles.loadingText}>
            Finding the best services for you...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  /**
   * Error state
   */
  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.center}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
            />
          }
        >
          <Text style={styles.errorTitle}>
            Something went wrong
          </Text>

          <Text style={styles.errorText}>
            We couldn't load your services.
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={loadHomeData}
          >
            <Text style={styles.retryText}>
              Try Again
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              Good morning 👋
            </Text>

            <Text style={styles.username}>
              Find a service near you
            </Text>
          </View>

          <TouchableOpacity style={styles.locationButton}>
            <Text style={styles.locationIcon}>
              📍
            </Text>

            <Text style={styles.locationText}>
              Current location
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <TouchableOpacity style={styles.searchContainer}>
          <Text style={styles.searchIcon}>
            🔍
          </Text>

          <Text style={styles.searchPlaceholder}>
            What service do you need?
          </Text>
        </TouchableOpacity>

        {/* Categories */}
        <SectionHeader
          title="Service Categories"
          onPress={() => {}}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalContent}
        >
          {categories.map(category => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
            >
              <View
                style={[
                  styles.categoryIcon,
                  {
                    backgroundColor: category.color,
                  },
                ]}
              >
                <Text style={styles.categoryEmoji}>
                  {category.name === 'Plumbing'
                    ? '🔧'
                    : category.name === 'Electrical'
                    ? '⚡'
                    : category.name === 'Cleaning'
                    ? '✨'
                    : category.name === 'HVAC'
                    ? '❄️'
                    : '🎨'}
                </Text>
              </View>

              <Text style={styles.categoryName}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Providers */}
        <SectionHeader
          title="Recommended Providers"
          onPress={() => {}}
        />

        {providers.map(provider => (
          <TouchableOpacity
            key={provider.id}
            style={styles.providerCard}
          >
            <View style={styles.providerAvatar}>
              <Text style={styles.avatarText}>
                {provider.name.charAt(0)}
              </Text>
            </View>

            <View style={styles.providerInfo}>
              <View style={styles.providerTitleRow}>
                <Text style={styles.providerName}>
                  {provider.name}
                </Text>

                {provider.verified && (
                  <Text style={styles.verified}>
                    ✓
                  </Text>
                )}
              </View>

              <Text style={styles.providerCategory}>
                {provider.category}
              </Text>

              <View style={styles.providerMeta}>
                <Text style={styles.rating}>
                  ★ {provider.rating}
                </Text>

                <Text style={styles.reviewCount}>
                  ({provider.reviewCount})
                </Text>

                <Text style={styles.distance}>
                  • {provider.distance} km
                </Text>
              </View>
            </View>

            <View style={styles.priceContainer}>
              <Text style={styles.price}>
                ${provider.hourlyRate}
              </Text>

              <Text style={styles.hour}>
                /hr
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Bookings */}
        <SectionHeader
          title="Recent Bookings"
          onPress={() => {}}
        />

        {bookings.map(booking => (
          <TouchableOpacity
            key={booking.id}
            style={styles.bookingCard}
          >
            <View style={styles.bookingIcon}>
              <Text>🔧</Text>
            </View>

            <View style={styles.bookingInfo}>
              <Text style={styles.bookingService}>
                {booking.serviceName}
              </Text>

              <Text style={styles.bookingProvider}>
                {booking.providerName}
              </Text>

              <Text style={styles.bookingDate}>
                {booking.date} • {booking.time}
              </Text>
            </View>

            <View style={styles.bookingRight}>
              <Text style={styles.bookingAmount}>
                ${booking.amount}
              </Text>

              <Text
                style={[
                  styles.bookingStatus,
                  booking.status === 'completed'
                    ? styles.completed
                    : styles.confirmed,
                ]}
              >
                {booking.status}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const SectionHeader = ({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) => {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>
        {title}
      </Text>

      <TouchableOpacity onPress={onPress}>
        <Text style={styles.seeAll}>
          See all
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;