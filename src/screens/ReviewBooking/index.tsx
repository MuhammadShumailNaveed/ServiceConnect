import React, { useMemo, useState } from 'react';

import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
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

import type {
  RootStackParamList,
} from '../../navigation/RootNavigator';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

import {
  mockBookings,
} from '../../mocks/booking.mock';

type NavigationProp =
  NativeStackNavigationProp<
    RootStackParamList,
    'ReviewBooking'
  >;

type ReviewRouteProp =
  RouteProp<
    RootStackParamList,
    'ReviewBooking'
  >;

const ReviewBookingScreen =
  () => {
    const navigation =
      useNavigation<NavigationProp>();

    const route =
      useRoute<ReviewRouteProp>();

    const {
      bookingId,
    } = route.params;

    const booking =
      useMemo(
        () =>
          mockBookings.find(
            item =>
              item.id ===
              bookingId,
          ),
        [bookingId],
      );

    const [rating, setRating] =
      useState(0);

    const [comment, setComment] =
      useState('');

    const [submitted, setSubmitted] =
      useState(false);

    if (!booking) {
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
              !
            </Text>

            <Text
              style={
                styles.errorTitle
              }
            >
              Booking Not Found
            </Text>

            <Text
              style={
                styles.errorText
              }
            >
              We couldn't find this
              booking.
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                navigation.goBack()
              }
              style={
                styles.primaryButton
              }
            >
              <Text
                style={
                  styles.primaryButtonText
                }
              >
                Go Back
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      );
    }

    /*
     * --------------------------------------------------
     * BUSINESS RULES
     * --------------------------------------------------
     *
     * Reviews are only allowed for completed bookings.
     *
     * The backend will enforce this again once integrated.
     */

    const isCompleted =
      booking.status ===
      'completed';

    /*
     * If your mock booking already contains a review,
     * treat it as already reviewed.
     *
     * We intentionally keep this flexible because your
     * current mock model may use a different review field.
     */
    const existingReview =
      (booking as any).review;

    const hasExistingReview =
      Boolean(existingReview);

    const handleRating =
      (value: number) => {
        setRating(value);
      };

    const handleSubmit =
      () => {
        if (!isCompleted) {
          Alert.alert(
            'Review Unavailable',
            'You can only review a completed booking.',
          );

          return;
        }

        if (hasExistingReview) {
          Alert.alert(
            'Already Reviewed',
            'You have already submitted a review for this booking.',
          );

          return;
        }

        if (
          rating < 1 ||
          rating > 5
        ) {
          Alert.alert(
            'Rating Required',
            'Please select a rating between 1 and 5 stars.',
          );

          return;
        }

        if (
          comment.trim().length ===
          0
        ) {
          Alert.alert(
            'Comment Required',
            'Please write a short comment about your experience.',
          );

          return;
        }

        setSubmitted(true);
      };

    /*
     * --------------------------------------------------
     * SUCCESS STATE
     * --------------------------------------------------
     */

    if (submitted) {
      return (
        <SafeAreaView
          style={styles.container}
        >
          <View
            style={
              styles.successContainer
            }
          >
            <View
              style={
                styles.successIconContainer
              }
            >
              <Text
                style={
                  styles.successIcon
                }
              >
                ✓
              </Text>
            </View>

            <Text
              style={
                styles.successTitle
              }
            >
              Review Submitted
            </Text>

            <Text
              style={
                styles.successText
              }
            >
              Thank you for sharing your
              experience with{' '}
              {
                booking.provider
                  .name
              }
              .
            </Text>

            <View
              style={
                styles.successRating
              }
            >
              {[
                1,
                2,
                3,
                4,
                5,
              ].map(star => (
                <Text
                  key={star}
                  style={
                    styles.successStar
                  }
                >
                  {star <=
                  rating
                    ? '★'
                    : '☆'}
                </Text>
              ))}
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                navigation.goBack()
              }
              style={
                styles.primaryButton
              }
            >
              <Text
                style={
                  styles.primaryButtonText
                }
              >
                Done
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      );
    }

    /*
     * --------------------------------------------------
     * ALREADY REVIEWED
     * --------------------------------------------------
     */

    if (
      hasExistingReview
    ) {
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
            <View
              style={
                styles.header
              }
            >
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  navigation.goBack()
                }
                style={
                  styles.backButton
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
                  styles.headerTitle
                }
              >
                Your Review
              </Text>

              <View
                style={
                  styles.headerSpacer
                }
              />
            </View>

            <View
              style={
                styles.providerCard
              }
            >
              <View
                style={
                  styles.providerAvatar
                }
              >
                <Text
                  style={
                    styles.providerAvatarText
                  }
                >
                  {booking.provider.name
                    .charAt(0)
                    .toUpperCase()}
                </Text>
              </View>

              <View
                style={
                  styles.providerInfo
                }
              >
                <Text
                  style={
                    styles.providerName
                  }
                >
                  {
                    booking.provider
                      .name
                  }
                </Text>

                <Text
                  style={
                    styles.serviceName
                  }
                >
                  {
                    booking.service
                      .name
                  }
                </Text>
              </View>
            </View>

            <View
              style={
                styles.reviewCard
              }
            >
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Your rating
              </Text>

              <View
                style={
                  styles.starsRow
                }
              >
                {[
                  1,
                  2,
                  3,
                  4,
                  5,
                ].map(star => (
                  <Text
                    key={star}
                    style={
                      styles.reviewStar
                    }
                  >
                    {star <=
                    Number(
                      existingReview.rating,
                    )
                      ? '★'
                      : '☆'}
                  </Text>
                ))}
              </View>

              <Text
                style={
                  styles.reviewComment
                }
              >
                {
                  existingReview.comment
                }
              </Text>
            </View>

            {existingReview.providerResponse ? (
              <View
                style={
                  styles.responseCard
                }
              >
                <Text
                  style={
                    styles.responseTitle
                  }
                >
                  Provider Response
                </Text>

                <Text
                  style={
                    styles.responseText
                  }
                >
                  {
                    existingReview.providerResponse
                  }
                </Text>
              </View>
            ) : null}
          </ScrollView>
        </SafeAreaView>
      );
    }

    /*
     * --------------------------------------------------
     * NOT COMPLETED
     * --------------------------------------------------
     */

    if (!isCompleted) {
      return (
        <SafeAreaView
          style={styles.container}
        >
          <View
            style={
              styles.centerContainer
            }
          >
            <View
              style={
                styles.lockContainer
              }
            >
              <Text
                style={
                  styles.lockIcon
                }
              >
                🔒
              </Text>
            </View>

            <Text
              style={
                styles.errorTitle
              }
            >
              Review Not Available
            </Text>

            <Text
              style={
                styles.errorText
              }
            >
              You can review a provider
              after the booking has been
              completed.
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                navigation.goBack()
              }
              style={
                styles.primaryButton
              }
            >
              <Text
                style={
                  styles.primaryButtonText
                }
              >
                Back to Booking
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
        <KeyboardAvoidingView
          style={
            styles.keyboardContainer
          }
          behavior={
            Platform.OS === 'ios'
              ? 'padding'
              : undefined
          }
        >
          <ScrollView
            showsVerticalScrollIndicator={
              false
            }
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={
              styles.content
            }
          >
            {/* HEADER */}

            <View
              style={
                styles.header
              }
            >
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  navigation.goBack()
                }
                style={
                  styles.backButton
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
                  styles.headerTitle
                }
              >
                Write a Review
              </Text>

              <View
                style={
                  styles.headerSpacer
                }
              />
            </View>

            {/* PROVIDER */}

            <View
              style={
                styles.providerCard
              }
            >
              <View
                style={
                  styles.providerAvatar
                }
              >
                <Text
                  style={
                    styles.providerAvatarText
                  }
                >
                  {booking.provider.name
                    .charAt(0)
                    .toUpperCase()}
                </Text>
              </View>

              <View
                style={
                  styles.providerInfo
                }
              >
                <Text
                  style={
                    styles.providerName
                  }
                >
                  {
                    booking.provider
                      .name
                  }
                </Text>

                <Text
                  style={
                    styles.serviceName
                  }
                >
                  {
                    booking.service
                      .name
                  }
                </Text>

                <Text
                  style={
                    styles.completedLabel
                  }
                >
                  Booking completed
                </Text>
              </View>
            </View>

            {/* RATING */}

            <View
              style={
                styles.ratingSection
              }
            >
              <Text
                style={
                  styles.sectionTitle
                }
              >
                How was your experience?
              </Text>

              <Text
                style={
                  styles.sectionSubtitle
                }
              >
                Your feedback helps other
                customers make better
                decisions.
              </Text>

              <View
                style={
                  styles.starsRow
                }
              >
                {[
                  1,
                  2,
                  3,
                  4,
                  5,
                ].map(star => (
                  <TouchableOpacity
                    key={star}
                    activeOpacity={0.7}
                    onPress={() =>
                      handleRating(
                        star,
                      )
                    }
                    style={
                      styles.starButton
                    }
                  >
                    <Text
                      style={[
                        styles.star,
                        star <=
                          rating &&
                          styles.selectedStar,
                      ]}
                    >
                      {star <=
                      rating
                        ? '★'
                        : '☆'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text
                style={
                  styles.ratingLabel
                }
              >
                {rating === 0
                  ? 'Select a rating'
                  : rating === 1
                  ? 'Poor'
                  : rating === 2
                  ? 'Fair'
                  : rating === 3
                  ? 'Good'
                  : rating === 4
                  ? 'Very Good'
                  : 'Excellent'}
              </Text>
            </View>

            {/* COMMENT */}

            <View
              style={
                styles.commentSection
              }
            >
              <View
                style={
                  styles.commentHeader
                }
              >
                <Text
                  style={
                    styles.sectionTitle
                  }
                >
                  Tell us about your
                  experience
                </Text>

                <Text
                  style={
                    styles.characterCount
                  }
                >
                  {comment.length}/500
                </Text>
              </View>

              <TextInput
                value={comment}
                onChangeText={text =>
                  setComment(
                    text.slice(
                      0,
                      500,
                    ),
                  )
                }
                multiline
                textAlignVertical="top"
                placeholder="What did you like about the service? Was the provider professional and reliable?"
                placeholderTextColor={
                  colors.textMuted
                }
                style={
                  styles.commentInput
                }
              />
            </View>

            {/* SUBMIT */}

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={
                handleSubmit
              }
              style={
                styles.submitButton
              }
            >
              <Text
                style={
                  styles.submitButtonText
                }
              >
                Submit Review
              </Text>
            </TouchableOpacity>

            <Text
              style={
                styles.footerText
              }
            >
              You can submit one review
              for each completed booking.
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  };

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        colors.background,
    },

    keyboardContainer: {
      flex: 1,
    },

    content: {
      paddingHorizontal:
        spacing.lg,
      paddingBottom:
        spacing.xxl,
    },

    header: {
      height: 64,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
    },

    backButton: {
      width: 42,
      height: 42,
      alignItems: 'center',
      justifyContent: 'center',
    },

    backIcon: {
      fontSize: 38,
      lineHeight: 40,
      color: colors.text,
    },

    headerTitle: {
      ...typography.h3,
      color: colors.text,
    },

    headerSpacer: {
      width: 42,
    },

    providerCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 18,
      padding: spacing.md,
      marginTop: spacing.sm,
    },

    providerAvatar: {
      width: 58,
      height: 58,
      borderRadius: 29,
      backgroundColor:
        colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
    },

    providerAvatarText: {
      fontSize: 22,
      fontWeight: '800',
      color: colors.primary,
    },

    providerInfo: {
      flex: 1,
      marginLeft: spacing.md,
    },

    providerName: {
      ...typography.bodyMedium,
      color: colors.text,
      fontWeight: '800',
    },

    serviceName: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      marginTop: 3,
    },

    completedLabel: {
      ...typography.caption,
      color: colors.primary,
      fontWeight: '700',
      marginTop: 5,
    },

    ratingSection: {
      backgroundColor:
        colors.surface,
      borderRadius: 18,
      padding: spacing.lg,
      marginTop: spacing.lg,
      alignItems: 'center',
    },

    sectionTitle: {
      ...typography.bodyMedium,
      color: colors.text,
      fontWeight: '800',
    },

    sectionSubtitle: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: 20,
      marginTop: 5,
    },

    starsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: spacing.md,
    },

    starButton: {
      paddingHorizontal: 5,
    },

    star: {
      fontSize: 42,
      color: colors.border,
    },

    selectedStar: {
      color: colors.primary,
    },

    ratingLabel: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      fontWeight: '700',
      marginTop: spacing.xs,
    },

    commentSection: {
      backgroundColor:
        colors.surface,
      borderRadius: 18,
      padding: spacing.lg,
      marginTop: spacing.md,
    },

    commentHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
      marginBottom: spacing.sm,
    },

    characterCount: {
      ...typography.caption,
      color: colors.textMuted,
    },

    commentInput: {
      minHeight: 150,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 14,
      paddingHorizontal:
        spacing.md,
      paddingTop: spacing.md,
      color: colors.text,
      fontSize: 15,
      lineHeight: 21,
      backgroundColor:
        colors.background,
    },

    submitButton: {
      height: 52,
      borderRadius: 15,
      backgroundColor:
        colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: spacing.lg,
    },

    submitButtonText: {
      ...typography.button,
      color: colors.white,
    },

    footerText: {
      ...typography.caption,
      color: colors.textMuted,
      textAlign: 'center',
      lineHeight: 18,
      marginTop: spacing.sm,
    },

    centerContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal:
        spacing.xxl,
    },

    errorIcon: {
      width: 58,
      height: 58,
      borderRadius: 29,
      backgroundColor:
        '#FEE2E2',
      color: '#B91C1C',
      textAlign: 'center',
      textAlignVertical: 'center',
      fontSize: 30,
      fontWeight: '800',
      marginBottom: spacing.md,
    },

    errorTitle: {
      ...typography.h3,
      color: colors.text,
      textAlign: 'center',
    },

    errorText: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: 21,
      marginTop: spacing.xs,
    },

    primaryButton: {
      minWidth: 150,
      height: 48,
      borderRadius: 14,
      backgroundColor:
        colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: spacing.lg,
      paddingHorizontal:
        spacing.lg,
    },

    primaryButtonText: {
      ...typography.button,
      color: colors.white,
    },

    lockContainer: {
      width: 76,
      height: 76,
      borderRadius: 25,
      backgroundColor:
        colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.md,
    },

    lockIcon: {
      fontSize: 32,
    },

    successContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal:
        spacing.xxl,
    },

    successIconContainer: {
      width: 88,
      height: 88,
      borderRadius: 44,
      backgroundColor:
        colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.lg,
    },

    successIcon: {
      fontSize: 46,
      color: colors.primary,
      fontWeight: '800',
    },

    successTitle: {
      ...typography.h2,
      color: colors.text,
      textAlign: 'center',
    },

    successText: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: 21,
      marginTop: spacing.sm,
    },

    successRating: {
      flexDirection: 'row',
      marginTop: spacing.lg,
    },

    successStar: {
      fontSize: 32,
      color: colors.primary,
      marginHorizontal: 2,
    },

    reviewCard: {
      backgroundColor:
        colors.surface,
      borderRadius: 18,
      padding: spacing.lg,
      marginTop: spacing.lg,
      alignItems: 'center',
    },

    reviewStar: {
      fontSize: 40,
      color: colors.primary,
      marginHorizontal: 2,
    },

    reviewComment: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      lineHeight: 21,
      textAlign: 'center',
      marginTop: spacing.md,
    },

    responseCard: {
      backgroundColor:
        colors.surface,
      borderRadius: 18,
      padding: spacing.lg,
      marginTop: spacing.md,
      borderLeftWidth: 3,
      borderLeftColor:
        colors.primary,
    },

    responseTitle: {
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '800',
    },

    responseText: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      lineHeight: 21,
      marginTop: spacing.xs,
    },
  });

export default ReviewBookingScreen;