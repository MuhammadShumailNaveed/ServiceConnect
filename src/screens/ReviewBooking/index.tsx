import React, {
  useCallback,
  useMemo,
  useState,
} from 'react';

import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';

import type {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import {
  useGetBookingQuery,
  useCreateReviewMutation,
} from '../../api/endpoints/bookingApi';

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

type ReviewRouteProp =
  RouteProp<
    RootStackParamList,
    'ReviewBooking'
  >;

const ReviewBooking = () => {
  const navigation =
    useNavigation<NavigationProp>();

  const route =
    useRoute<ReviewRouteProp>();

  const bookingId =
    route.params.bookingId;

  const {
    data: booking,
    isLoading,
    isFetching,
    error,
  } = useGetBookingQuery(
    bookingId,
  );

  const [
    createReview,
  ] = useCreateReviewMutation();

  const [
    rating,
    setRating,
  ] = useState<number>(0);

  const [
    comment,
    setComment,
  ] = useState<string>('');

  const [
    submittedReview,
    setSubmittedReview,
  ] = useState<boolean>(false);

  const isCompleted =
    booking?.status ===
    'completed';

  const bookingDate =
    useMemo(() => {
      if (!booking?.scheduled_at) {
        return 'Not available';
      }

      const date =
        new Date(
          booking.scheduled_at,
        );

      if (
        Number.isNaN(
          date.getTime(),
        )
      ) {
        return booking.scheduled_at;
      }

      return date.toLocaleString();
    }, [
      booking?.scheduled_at,
    ]);

  const handleSubmit =
    useCallback(
      async () => {
        if (!booking) {
          return;
        }

        if (!isCompleted) {
          Alert.alert(
            'Review unavailable',
            'You can review a booking after the service has been completed.',
          );

          return;
        }

        if (rating < 1) {
          Alert.alert(
            'Rating required',
            'Please select a rating before submitting your review.',
          );

          return;
        }

        try {

          await createReview({
            bookingId:
              booking.id,
            review: {
              rating,
              comment:
                comment.trim(),
            },
          }).unwrap();

          setSubmittedReview(
            true,
          );

          Alert.alert(
            'Review submitted',
            'Thank you for sharing your experience.',
          );
        } catch (submitError) {
          console.error(
            '[REVIEW] Failed to submit review:',
            submitError,
          );

          Alert.alert(
            'Unable to submit review',
            'Something went wrong while submitting your review. Please try again.',
          );
        }
      },
      [
        booking,
        comment,
        createReview,
        isCompleted,
        rating,
      ],
    );

  if (
    isLoading ||
    isFetching
  ) {
    return (
      <SafeAreaView
        style={styles.container}
      >
        <View
          style={styles.loading}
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
            Loading booking...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (
    error ||
    !booking
  ) {
    return (
      <SafeAreaView
        style={styles.container}
      >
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
            Unable to load booking
          </Text>

          <Text
            style={
              styles.errorText
            }
          >
            We couldn't load the
            booking information.
          </Text>

          <TouchableOpacity
            activeOpacity={0.8}
            style={
              styles.retryButton
            }
            onPress={() =>
              navigation.goBack()
            }
          >
            <Text
              style={
                styles.retryText
              }
            >
              Go Back
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (
    submittedReview
  ) {
    return (
      <SafeAreaView
        style={styles.container}
      >
        <View
          style={
            styles.successContainer
          }
        >
          <Text
            style={
              styles.successIcon
            }
          >
            ✓
          </Text>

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
            Thank you for sharing
            your experience.
          </Text>

          <TouchableOpacity
            activeOpacity={0.8}
            style={
              styles.primaryButton
            }
            onPress={() =>
              navigation.goBack()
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
          style={styles.header}
        >
          <Text
            style={styles.title}
          >
            Review Service
          </Text>

          <Text
            style={styles.subtitle}
          >
            Share your experience
          </Text>
        </View>

        <View
          style={styles.bookingCard}
        >
          <Text
            style={
              styles.sectionTitle
            }
          >
            Booking Information
          </Text>

          <View
            style={styles.infoRow}
          >
            <Text
              style={
                styles.infoLabel
              }
            >
              Booking ID
            </Text>

            <Text
              style={
                styles.infoValue
              }
            >
              #{booking.id}
            </Text>
          </View>

          <View
            style={styles.infoRow}
          >
            <Text
              style={
                styles.infoLabel
              }
            >
              Provider ID
            </Text>

            <Text
              style={
                styles.infoValue
              }
            >
              #{booking.provider_id}
            </Text>
          </View>

          <View
            style={styles.infoRow}
          >
            <Text
              style={
                styles.infoLabel
              }
            >
              Service Category
            </Text>

            <Text
              style={
                styles.infoValue
              }
            >
              #
              {
                booking.service_category_id
              }
            </Text>
          </View>

          <View
            style={styles.infoRow}
          >
            <Text
              style={
                styles.infoLabel
              }
            >
              Scheduled At
            </Text>

            <Text
              style={
                styles.infoValue
              }
            >
              {bookingDate}
            </Text>
          </View>

          <View
            style={styles.infoRow}
          >
            <Text
              style={
                styles.infoLabel
              }
            >
              Status
            </Text>

            <Text
              style={
                styles.infoValue
              }
            >
              {booking.status}
            </Text>
          </View>
        </View>

        {!isCompleted ? (
          <View
            style={
              styles.warningContainer
            }
          >
            <Text
              style={
                styles.warningTitle
              }
            >
              Review not available
            </Text>

            <Text
              style={
                styles.warningText
              }
            >
              This booking must be
              completed before you
              can submit a review.
            </Text>
          </View>
        ) : (
          <>
            <View
              style={
                styles.ratingContainer
              }
            >
              <Text
                style={
                  styles.sectionTitle
                }
              >
                How was your service?
              </Text>

              <View
                style={
                  styles.starsContainer
                }
              >
                {[1, 2, 3, 4, 5].map(
                  star => {
                    const selected =
                      star <= rating;

                    return (
                      <TouchableOpacity
                        key={
                          star
                        }
                        activeOpacity={
                          0.7
                        }
                        onPress={() =>
                          setRating(
                            star,
                          )
                        }
                      >
                        <Text
                          style={[
                            styles.star,
                            selected &&
                              styles.selectedStar,
                          ]}
                        >
                          ★
                        </Text>
                      </TouchableOpacity>
                    );
                  },
                )}
              </View>

              <Text
                style={
                  styles.ratingText
                }
              >
                {rating === 0
                  ? 'Select a rating'
                  : `${rating} out of 5`}
              </Text>
            </View>

            <View
              style={
                styles.commentContainer
              }
            >
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Your Feedback
              </Text>

              <TextInput
                value={comment}
                onChangeText={
                  setComment
                }
                placeholder="Tell us about your experience..."
                placeholderTextColor={
                  colors.textSecondary
                }
                multiline
                textAlignVertical="top"
                maxLength={1000}
                style={
                  styles.commentInput
                }
              />

              <Text
                style={
                  styles.characterCount
                }
              >
                {comment.length}/1000
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              disabled={
                rating === 0
              }
              onPress={
                handleSubmit
              }
              style={[
                styles.primaryButton,
                rating === 0 &&
                  styles.disabledButton,
              ]}
            >
              <Text
                style={
                  styles.primaryButtonText
                }
              >
                Submit Review
              </Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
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

    content: {
      padding: 20,
      paddingBottom: 40,
    },

    header: {
      marginBottom: 24,
    },

    title: {
      fontSize: 26,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 6,
    },

    subtitle: {
      fontSize: 14,
      color: colors.textSecondary,
    },

    bookingCard: {
      backgroundColor:
        colors.white,
      borderRadius: 16,
      padding: 18,
      marginBottom: 18,
      borderWidth: 1,
      borderColor:
        colors.border,
    },

    sectionTitle: {
      fontSize: 17,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 14,
    },

    infoRow: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      paddingVertical: 9,
    },

    infoLabel: {
      fontSize: 14,
      color: colors.textSecondary,
      flex: 1,
    },

    infoValue: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
      flex: 1,
      textAlign: 'right',
    },

    ratingContainer: {
      backgroundColor:
        colors.white,
      borderRadius: 16,
      padding: 18,
      marginBottom: 18,
      alignItems: 'center',
      borderWidth: 1,
      borderColor:
        colors.border,
    },

    starsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'center',
      marginVertical: 8,
    },

    star: {
      fontSize: 40,
      color: colors.border,
      marginHorizontal: 4,
    },

    selectedStar: {
      color: colors.primary,
    },

    ratingText: {
      fontSize: 14,
      color: colors.textSecondary,
      marginTop: 4,
    },

    commentContainer: {
      backgroundColor:
        colors.white,
      borderRadius: 16,
      padding: 18,
      marginBottom: 18,
      borderWidth: 1,
      borderColor:
        colors.border,
    },

    commentInput: {
      minHeight: 140,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 12,
      padding: 14,
      fontSize: 15,
      color: colors.text,
      backgroundColor:
        colors.background,
    },

    characterCount: {
      alignSelf: 'flex-end',
      marginTop: 6,
      fontSize: 12,
      color: colors.textSecondary,
    },

    warningContainer: {
      backgroundColor:
        colors.white,
      borderRadius: 16,
      padding: 18,
      borderWidth: 1,
      borderColor:
        colors.border,
      marginBottom: 20,
    },

    warningTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 6,
    },

    warningText: {
      fontSize: 14,
      lineHeight: 21,
      color: colors.textSecondary,
    },

    primaryButton: {
      minHeight: 52,
      borderRadius: 14,
      backgroundColor:
        colors.primary,
      alignItems: 'center',
      justifyContent:
        'center',
      paddingHorizontal: 20,
      marginTop: 4,
    },

    disabledButton: {
      opacity: 0.5,
    },

    primaryButtonText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: '700',
    },

    loading: {
      flex: 1,
      alignItems: 'center',
      justifyContent:
        'center',
      padding: 20,
    },

    loadingText: {
      marginTop: 12,
      fontSize: 14,
      color: colors.textSecondary,
    },

    errorContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent:
        'center',
      padding: 24,
    },

    errorTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 8,
    },

    errorText: {
      fontSize: 14,
      lineHeight: 21,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: 20,
    },

    retryButton: {
      minHeight: 48,
      paddingHorizontal: 28,
      borderRadius: 12,
      backgroundColor:
        colors.primary,
      alignItems: 'center',
      justifyContent:
        'center',
    },

    retryText: {
      color: colors.white,
      fontSize: 15,
      fontWeight: '700',
    },

    successContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent:
        'center',
      padding: 24,
    },

    successIcon: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor:
        colors.primary,
      color: colors.white,
      textAlign: 'center',
      textAlignVertical: 'center',
      fontSize: 42,
      fontWeight: '700',
      marginBottom: 20,
      overflow: 'hidden',
    },

    successTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 8,
    },

    successText: {
      fontSize: 15,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: 24,
    },
  });

export default ReviewBooking;