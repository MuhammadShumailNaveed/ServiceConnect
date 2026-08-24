import React, {
  useEffect,
  useMemo,
} from 'react';

import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  Text,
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
  useGetProviderByIdQuery,
  useGetProviderServicesQuery,
  useGetProviderAvailabilityQuery,
  useGetProviderReviewsQuery,
} from '../../api/endpoints/providerApi';

import ProviderHeader from '../../components/ProviderHeader';

import ProviderServiceCard from '../../components/ProviderServiceCard';

import ProviderReviewCard from '../../components/ProviderReviewCard';

import type {
  ProviderDetails,
  ProviderService,
} from '../../types/providers';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

import type {
  RootStackParamList,
} from '../../navigation/RootNavigator';

type NavigationProp =
  NativeStackNavigationProp<
    RootStackParamList
  >;

type ProviderDetailsRouteProp =
  RouteProp<
    RootStackParamList,
    'ProviderDetails'
  >;

const ProviderDetailsScreen =
  () => {
    const navigation =
      useNavigation<NavigationProp>();

    const route =
      useRoute<
        ProviderDetailsRouteProp
      >();

    const {
      providerId,
    } = route.params;

    const {
      data: providerResponse,
      isLoading:
        providerLoading,
      isError:
        providerError,
      refetch:
        refetchProvider,
    } =
      useGetProviderByIdQuery(
        providerId,
      );

    const {
      data:
        servicesResponse = [],
      isLoading:
        servicesLoading,
    } =
      useGetProviderServicesQuery(
        providerId,
      );

    const {
      data:
        availabilityResponse = [],
      isLoading:
        availabilityLoading,
    } =
      useGetProviderAvailabilityQuery(
        providerId,
      );

    const {
      data:
        reviewsResponse = [],
      isLoading:
        reviewsLoading,
    } =
      useGetProviderReviewsQuery(
        providerId,
      );

    const provider:
      ProviderDetails |
      undefined =
      useMemo(() => {
        if (!providerResponse) {
          return undefined;
        }

        return {
          ...providerResponse,

          services:
            servicesResponse.filter(
              service =>
                service.active !==
                false,
            ),

          availability:
            availabilityResponse,

          reviews:
            reviewsResponse,
        };
      }, [
        providerResponse,
        servicesResponse,
        availabilityResponse,
        reviewsResponse,
      ]);

    useEffect(() => {
      if (providerError) {
        console.error(
          '[PROVIDER DETAILS] Failed to load provider.',
        );
      }
    }, [
      providerError,
    ]);

    const handleBookProvider =
      () => {
        if (!provider) {
          return;
        }

        if (
          provider.services.length ===
          0
        ) {
          return;
        }

        navigation.navigate(
          'SelectService',
          {
            providerId:
              provider.id,

            providerName:
              provider.name,
          },
        );
      };

    const handleServicePress =
      (
        service: ProviderService,
      ) => {
        if (!provider) {
          return;
        }

        navigation.navigate(
          'SelectService',
          {
            providerId:
              provider.id,

            providerName:
              provider.name,

            serviceId:
              service.id,
          },
        );
      };

    const loading =
      providerLoading ||
      servicesLoading ||
      availabilityLoading ||
      reviewsLoading;

    if (
      loading &&
      !provider
    ) {
      return (
        <SafeAreaView
          style={styles.container}
        >
          <View
            style={
              styles.centerContainer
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
              Loading provider...
            </Text>
          </View>
        </SafeAreaView>
      );
    }

    if (
      providerError ||
      !provider
    ) {
      return (
        <SafeAreaView
          style={styles.container}
        >
          <View
            style={
              styles.centerContainer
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
              Provider unavailable
            </Text>

            <Text
              style={
                styles.errorMessage
              }
            >
              We couldn't load this
              provider right now.
            </Text>

            <TouchableOpacity
              style={
                styles.retryButton
              }
              onPress={() =>
                refetchProvider()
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

    return (
      <SafeAreaView
        style={styles.container}
      >
        <ScrollView
          showsVerticalScrollIndicator={
            false
          }
          contentContainerStyle={
            styles.content
          }
        >
          <ProviderHeader
            provider={provider}
          />

          <View
            style={
              styles.section
            }
          >
            <Text
              style={
                styles.sectionTitle
              }
            >
              Services
            </Text>

            {provider.services.length ===
            0 ? (
              <Text
                style={
                  styles.emptyText
                }
              >
                No services available.
              </Text>
            ) : (
              provider.services.map(
                service => (
                  <ProviderServiceCard
                    key={
                      service.id
                    }
                    service={
                      service
                    }
                    onPress={() =>
                      handleServicePress(
                        service,
                      )
                    }
                  />
                ),
              )
            )}
          </View>

          <View
            style={
              styles.section
            }
          >
            <Text
              style={
                styles.sectionTitle
              }
            >
              Availability
            </Text>

            {provider.availability.length ===
            0 ? (
              <Text
                style={
                  styles.emptyText
                }
              >
                No availability information
                is currently available.
              </Text>
            ) : (
              provider.availability.map(
                item => (
                  <View
                    key={
                      item.id
                    }
                    style={
                      styles.availabilityRow
                    }
                  >
                    <Text
                      style={
                        styles.dayText
                      }
                    >
                      {item.day}
                    </Text>

                    <Text
                      style={
                        styles.timeText
                      }
                    >
                      {item.isAvailable
                        ? `${item.startTime} - ${item.endTime}`
                        : 'Unavailable'}
                    </Text>
                  </View>
                ),
              )
            )}
          </View>

          <View
            style={
              styles.section
            }
          >
            <Text
              style={
                styles.sectionTitle
              }
            >
              Reviews
            </Text>

            {provider.reviews.length ===
            0 ? (
              <Text
                style={
                  styles.emptyText
                }
              >
                No reviews yet.
              </Text>
            ) : (
              provider.reviews.map(
                review => (
                  <ProviderReviewCard
                    key={
                      review.id
                    }
                    review={
                      review
                    }
                  />
                ),
              )
            )}
          </View>

          <TouchableOpacity
            style={
              styles.bookButton
            }
            onPress={
              handleBookProvider
            }
            disabled={
              provider.services.length ===
              0
            }
          >
            <Text
              style={
                styles.bookButtonText
              }
            >
              Book Now
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  };

const styles = {
  container: {
    flex: 1,
    backgroundColor:
      colors.background,
  },

  content: {
    padding:
      spacing.lg,
    paddingBottom:
      spacing.xl * 2,
  },

  centerContainer: {
    flex: 1,
    alignItems:
      'center' as const,
    justifyContent:
      'center' as const,
    padding:
      spacing.lg,
  },

  loadingText: {
    ...typography.bodyMedium,
    color:
      colors.textSecondary,
    marginTop:
      spacing.md,
  },

  errorIcon: {
    fontSize: 42,
    marginBottom:
      spacing.md,
  },

  errorTitle: {
    ...typography.h3,
    color:
      colors.text,
    textAlign:
      'center' as const,
  },

  errorMessage: {
    ...typography.bodyMedium,
    color:
      colors.textSecondary,
    textAlign:
      'center' as const,
    marginTop:
      spacing.sm,
  },

  retryButton: {
    marginTop:
      spacing.lg,
    backgroundColor:
      colors.primary,
    paddingHorizontal:
      spacing.xl,
    paddingVertical:
      spacing.md,
    borderRadius: 10,
  },

  retryText: {
    ...typography.bodyMedium,
    color:
      colors.white,
    fontWeight:
      '700' as const,
  },

  section: {
    marginTop:
      spacing.lg,
  },

  sectionTitle: {
    ...typography.h3,
    color:
      colors.text,
    marginBottom:
      spacing.sm,
  },

  emptyText: {
    ...typography.bodySmall,
    color:
      colors.textMuted,
  },

  availabilityRow: {
    flexDirection:
      'row' as const,
    justifyContent:
      'space-between' as const,
    paddingVertical:
      spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor:
      colors.border,
  },

  dayText: {
    ...typography.bodySmall,
    color:
      colors.text,
    fontWeight:
      '600' as const,
  },

  timeText: {
    ...typography.bodySmall,
    color:
      colors.textSecondary,
  },

  bookButton: {
    marginTop:
      spacing.xl,
    backgroundColor:
      colors.primary,
    paddingVertical:
      spacing.md,
    borderRadius: 12,
    alignItems:
      'center' as const,
  },

  bookButtonText: {
    ...typography.bodyMedium,
    color:
      colors.white,
    fontWeight:
      '700' as const,
  },
};

export default ProviderDetailsScreen;