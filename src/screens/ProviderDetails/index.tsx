import React from 'react';

import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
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
} from '../../api/endpoints/providerApi';

import ProviderHeader from '../../components/ProviderHeader';

import ProviderServiceCard from '../../components/ProviderServiceCard';

import ProviderReviewCard from '../../components/ProviderReviewCard';

import {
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
      useRoute<ProviderDetailsRouteProp>();

    const {
      providerId,
    } = route.params;

    const {
      data: provider,
      isLoading,
      isError,
      refetch,
    } =
      useGetProviderByIdQuery(
        providerId,
      );

    /*
     * --------------------------------------------------
     * BOOK PROVIDER
     * --------------------------------------------------
     *
     * Opens the booking flow and allows the user
     * to select a service.
     */
    const handleBookProvider =
      () => {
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
          },
        );
      };

    /*
     * --------------------------------------------------
     * BOOK PARTICULAR SERVICE
     * --------------------------------------------------
     *
     * Opens the booking flow with the selected
     * service ID.
     */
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

    /*
     * --------------------------------------------------
     * LOADING
     * --------------------------------------------------
     */

    if (isLoading) {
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

    /*
     * --------------------------------------------------
     * ERROR
     * --------------------------------------------------
     */

    if (
      isError ||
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
              provider's information.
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

    return (
      <SafeAreaView
        style={styles.container}
      >
        {/* HEADER */}

        <View
          style={
            styles.navigationBar
          }
        >
          <TouchableOpacity
            style={
              styles.backButton
            }
            onPress={() =>
              navigation.goBack()
            }
          >
            <Text
              style={
                styles.backIcon
              }
            >
              ‹
            </Text>
          </TouchableOpacity>

          <Text
            style={
              styles.navigationTitle
            }
          >
            Provider Details
          </Text>

          <View
            style={
              styles.navigationPlaceholder
            }
          />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={
            false
          }
          contentContainerStyle={
            styles.scrollContent
          }
        >
          {/* PROVIDER */}

          <ProviderHeader
            provider={provider}
          />

          {/* LOCATION */}

          {provider.location ? (
            <View
              style={
                styles.infoCard
              }
            >
              <View
                style={
                  styles.infoIconContainer
                }
              >
                <Text
                  style={
                    styles.infoIcon
                  }
                >
                  📍
                </Text>
              </View>

              <View
                style={
                  styles.infoContent
                }
              >
                <Text
                  style={
                    styles.infoTitle
                  }
                >
                  Service Area
                </Text>

                <Text
                  style={
                    styles.infoText
                  }
                >
                  {provider.location}
                </Text>
              </View>
            </View>
          ) : null}

          {/* SERVICES */}

          <View
            style={styles.section}
          >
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
                Services
              </Text>

              <Text
                style={
                  styles.sectionCount
                }
              >
                {provider.services
                  .length}{' '}
                services
              </Text>
            </View>

            {provider.services
              .length > 0 ? (
              provider.services.map(
                service => (
                  <ProviderServiceCard
                    key={
                      service.id
                    }
                    service={
                      service
                    }
                    onPress={
                      handleServicePress
                    }
                  />
                ),
              )
            ) : (
              <View
                style={
                  styles.emptySection
                }
              >
                <Text
                  style={
                    styles.emptyText
                  }
                >
                  No services
                  available.
                </Text>
              </View>
            )}
          </View>

          {/* AVAILABILITY */}

          <View
            style={styles.section}
          >
            <Text
              style={
                styles.sectionTitle
              }
            >
              Availability
            </Text>

            <View
              style={
                styles.availabilityCard
              }
            >
              {provider.availability
                .map(
                  day => (
                    <View
                      key={
                        day.day
                      }
                      style={
                        styles.dayRow
                      }
                    >
                      <Text
                        style={
                          styles.dayName
                        }
                      >
                        {day.day}
                      </Text>

                      {day.isAvailable ? (
                        <Text
                          style={
                            styles.available
                          }
                        >
                          {day.startTime ??
                            ''}{' '}
                          -{' '}
                          {day.endTime ??
                            ''}
                        </Text>
                      ) : (
                        <Text
                          style={
                            styles.unavailable
                          }
                        >
                          Closed
                        </Text>
                      )}
                    </View>
                  ),
                )}
            </View>
          </View>

          {/* REVIEWS */}

          <View
            style={styles.section}
          >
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
                Reviews
              </Text>

              <Text
                style={
                  styles.sectionCount
                }
              >
                {provider.reviewCount ??
                  0}
              </Text>
            </View>

            {provider.reviews
              .length > 0 ? (
              provider.reviews
                .slice(0, 5)
                .map(review => (
                  <ProviderReviewCard
                    key={
                      review.id
                    }
                    review={
                      review
                    }
                  />
                ))
            ) : (
              <View
                style={
                  styles.emptySection
                }
              >
                <Text
                  style={
                    styles.emptyText
                  }
                >
                  No reviews yet.
                </Text>
              </View>
            )}
          </View>
        </ScrollView>

        {/* STICKY BOOK BUTTON */}

        <View
          style={
            styles.bottomContainer
          }
        >
          <View
            style={
              styles.priceContainer
            }
          >
            <Text
              style={
                styles.startingText
              }
            >
              Starting from
            </Text>

            <Text
              style={
                styles.price
              }
            >
              $
              {provider.hourlyRate ??
                0}
              /hr
            </Text>
          </View>

          <TouchableOpacity
            style={
              styles.bookButton
            }
            onPress={
              handleBookProvider
            }
            activeOpacity={0.85}
          >
            <Text
              style={
                styles.bookButtonText
              }
            >
              Book Now
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  };

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      colors.background,
  },

  navigationBar: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
    paddingHorizontal:
      spacing.md,
    borderBottomWidth: 1,
    borderBottomColor:
      colors.border,
    backgroundColor:
      colors.background,
  },

  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backIcon: {
    fontSize: 38,
    lineHeight: 38,
    color: colors.text,
    fontWeight: '300',
  },

  navigationTitle: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '700',
  },

  navigationPlaceholder: {
    width: 40,
  },

  scrollContent: {
    padding:
      spacing.lg,
    paddingBottom: 130,
  },

  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor:
      colors.border,
    padding:
      spacing.md,
    marginBottom:
      spacing.lg,
  },

  infoIconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor:
      colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoIcon: {
    fontSize: 19,
  },

  infoContent: {
    flex: 1,
    marginLeft:
      spacing.sm,
  },

  infoTitle: {
    ...typography.caption,
    color:
      colors.textSecondary,
  },

  infoText: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '600',
    marginTop: 2,
  },

  section: {
    marginBottom:
      spacing.xl,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
    marginBottom:
      spacing.md,
  },

  sectionTitle: {
    ...typography.h3,
    color: colors.text,
  },

  sectionCount: {
    ...typography.caption,
    color:
      colors.textSecondary,
  },

  availabilityCard: {
    backgroundColor:
      colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor:
      colors.border,
    paddingHorizontal:
      spacing.md,
  },

  dayRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
    borderBottomWidth: 1,
    borderBottomColor:
      colors.border,
  },

  dayName: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '600',
  },

  available: {
    ...typography.caption,
    color: colors.success,
    fontWeight: '600',
  },

  unavailable: {
    ...typography.caption,
    color: colors.textMuted,
  },

  emptySection: {
    padding:
      spacing.lg,
    borderRadius: 14,
    backgroundColor:
      colors.surface,
    borderWidth: 1,
    borderColor:
      colors.border,
  },

  emptyText: {
    ...typography.bodySmall,
    color:
      colors.textSecondary,
    textAlign: 'center',
  },

  bottomContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    minHeight: 82,
    backgroundColor:
      colors.surface,
    borderTopWidth: 1,
    borderTopColor:
      colors.border,
    paddingHorizontal:
      spacing.lg,
    paddingVertical:
      spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
  },

  priceContainer: {
    flex: 1,
  },

  startingText: {
    ...typography.caption,
    color:
      colors.textSecondary,
  },

  price: {
    ...typography.h3,
    color: colors.text,
    marginTop: 2,
  },

  bookButton: {
    height: 52,
    paddingHorizontal:
      spacing.xxl,
    borderRadius: 14,
    backgroundColor:
      colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bookButtonText: {
    ...typography.button,
    color: colors.white,
  },

  centerContainer: {
    flex: 1,
    justifyContent:
      'center',
    alignItems: 'center',
    padding:
      spacing.xxl,
  },

  loadingText: {
    ...typography.bodySmall,
    color:
      colors.textSecondary,
    marginTop:
      spacing.md,
  },

  errorIcon: {
    fontSize: 44,
  },

  errorTitle: {
    ...typography.h3,
    color: colors.text,
    marginTop:
      spacing.lg,
  },

  errorMessage: {
    ...typography.bodySmall,
    color:
      colors.textSecondary,
    textAlign: 'center',
    marginTop:
      spacing.sm,
    maxWidth: 300,
  },

  retryButton: {
    marginTop:
      spacing.xl,
    backgroundColor:
      colors.primary,
    paddingHorizontal:
      spacing.xxl,
    paddingVertical:
      spacing.md,
    borderRadius: 12,
  },

  retryText: {
    ...typography.button,
    color: colors.white,
  },
});

export default ProviderDetailsScreen;