import React, {
  useState,
} from 'react';

import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { formatPrice } from '../../utils/currency';
import {
  useNavigation,
} from '@react-navigation/native';

import type {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import type {
  RootState,
} from '../../store/store';

import {
  setBookingId,
  setBookingStatus,
} from '../../store/bookingSlice';

import {
  useCreateBookingMutation,
} from '../../api/endpoints/bookingApi';

import BookingProgress from '../../components/BookingProgress';

import BookingSummaryCard from '../../components/BookingSummaryCard';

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
  RootStackParamList,
} from '../../navigation/RootNavigator';

type NavigationProp =
  NativeStackNavigationProp<
    RootStackParamList
  >;

/**
 * ======================================================
 * DATE/TIME HELPER
 * ======================================================
 */
const buildScheduledAt = (
  date: string,
  time: string,
): string | null => {
  if (!date || !time) {
    return null;
  }

  let datePart = date.trim();

  const isoDateMatch =
    datePart.match(
      /^(\d{4}-\d{2}-\d{2})/,
    );

  if (isoDateMatch) {
    datePart = isoDateMatch[1];
  } else {
    const parsedDate =
      new Date(datePart);

    if (
      Number.isNaN(
        parsedDate.getTime(),
      )
    ) {
      return null;
    }

    const year =
      parsedDate.getFullYear();

    const month =
      String(
        parsedDate.getMonth() + 1,
      ).padStart(2, '0');

    const day =
      String(
        parsedDate.getDate(),
      ).padStart(2, '0');

    datePart =
      `${year}-${month}-${day}`;
  }

  const normalizedTime =
    time
      .trim()
      .toUpperCase();

  const twelveHourMatch =
    normalizedTime.match(
      /^(\d{1,2}):(\d{2})\s*(AM|PM)$/,
    );

  if (twelveHourMatch) {
    let hour =
      Number(
        twelveHourMatch[1],
      );

    const minute =
      twelveHourMatch[2];

    const period =
      twelveHourMatch[3];

    if (
      period === 'PM' &&
      hour !== 12
    ) {
      hour += 12;
    }

    if (
      period === 'AM' &&
      hour === 12
    ) {
      hour = 0;
    }

    const hourString =
      String(hour).padStart(
        2,
        '0',
      );

    return `${datePart}T${hourString}:${minute}:00Z`;
  }

  const twentyFourHourMatch =
    normalizedTime.match(
      /^(\d{1,2}):(\d{2})$/,
    );

  if (twentyFourHourMatch) {
    const hour =
      String(
        Number(
          twentyFourHourMatch[1],
        ),
      ).padStart(2, '0');

    const minute =
      twentyFourHourMatch[2];

    return `${datePart}T${hour}:${minute}:00Z`;
  }

  const fallback =
    new Date(
      `${datePart} ${time}`,
    );

  if (
    Number.isNaN(
      fallback.getTime(),
    )
  ) {
    return null;
  }

  return fallback.toISOString();
};

/**
 * ======================================================
 * ERROR HELPER
 * ======================================================
 */
const getBookingErrorMessage = (
  error: any,
): string => {
  const data =
    error?.data;

  if (
    typeof data?.error ===
    'string'
  ) {
    return data.error;
  }

  if (
    Array.isArray(
      data?.errors,
    ) &&
    data.errors.length > 0
  ) {
    return data.errors.join(
      '\n',
    );
  }

  if (
    typeof data?.message ===
    'string'
  ) {
    return data.message;
  }

  if (
    typeof error?.error ===
    'string'
  ) {
    return error.error;
  }

  return 'Unable to create the booking. Please try again.';
};

/**
 * ======================================================
 * RAILS ADDRESS ID HELPER
 * ======================================================
 *
 * We intentionally check several possible property names
 * because your address model may currently use either
 * `id`, `addressId`, or `railsId`.
 *
 * The value returned from this function MUST be numeric.
 */
const getRailsAddressId = (
  address: any,
): number | null => {
  if (!address) {
    return null;
  }

  const possibleIds = [
    address.railsId,
    address.railsAddressId,
    address.addressId,
    address.id,
  ];

  for (
    const value of possibleIds
  ) {
    if (
      value === null ||
      value === undefined ||
      value === ''
    ) {
      continue;
    }

    const numericId =
      Number(value);

    if (
      Number.isFinite(
        numericId,
      ) &&
      numericId > 0
    ) {
      return numericId;
    }
  }

  return null;
};

/**
 * ======================================================
 * SCREEN
 * ======================================================
 */
const BookingSummaryScreen =
  () => {
    const navigation =
      useNavigation<NavigationProp>();

    const dispatch =
      useDispatch();

    /**
     * ==================================================
     * BOOKING STATE
     * ==================================================
     */
    const booking =
      useSelector(
        (
          state: RootState,
        ) =>
          state.booking,
      );

    /**
     * ==================================================
     * ADDRESS STATE
     * ==================================================
     *
     * IMPORTANT:
     * We get the selected address from the address store
     * instead of trusting booking.location.addressId.
     */
    const {
      addresses,
      selectedAddressId,
    } =
      useSelector(
        (
          state: RootState,
        ) =>
          state.addresses,
      );

    /**
     * Find the currently selected address.
     */
    const selectedAddress =
      addresses.find(
        address =>
          address.id ===
          selectedAddressId,
      );

    /**
     * ==================================================
     * API
     * ==================================================
     */
    const [
      createBooking,
      {
        isLoading: submitting,
      },
    ] =
      useCreateBookingMutation();

    /**
     * ==================================================
     * LOCAL ERROR
     * ==================================================
     */
    const [
      errorMessage,
      setErrorMessage,
    ] =
      useState<
        string | null
      >(null);

    /**
     * ==================================================
     * CONFIRM BOOKING
     * ==================================================
     */
    const handleConfirm =
      async () => {
        setErrorMessage(
          null,
        );

        /**
         * ----------------------------------------------
         * BASIC BOOKING VALIDATION
         * ----------------------------------------------
         */
        if (
          !booking.providerId ||
          !booking.service ||
          !booking.date ||
          !booking.time ||
          !booking.location
        ) {
          const message =
            'Please complete all booking details before confirming.';

          setErrorMessage(
            message,
          );

          Alert.alert(
            'Incomplete Booking',
            message,
          );

          return;
        }

        /**
         * ----------------------------------------------
         * SELECTED ADDRESS VALIDATION
         * ----------------------------------------------
         */
        if (
          !selectedAddress
        ) {
          const message =
            'Please select an address before confirming the booking.';

          setErrorMessage(
            message,
          );

          Alert.alert(
            'Booking Error',
            message,
          );

          return;
        }

        /**
         * ----------------------------------------------
         * GET REAL RAILS ADDRESS ID
         * ----------------------------------------------
         *
         * NEVER send:
         *
         * Home
         * Work
         * array index
         * local address_123456 ID
         *
         * Rails expects:
         *
         * address_id: 5
         */
        const addressId =
          getRailsAddressId(
            selectedAddress,
          );

        /**
         * Debug information.
         */
        console.log(
          '[BOOKING] Selected address:',
          JSON.stringify(
            selectedAddress,
            null,
            2,
          ),
        );

        console.log(
          '[BOOKING] Selected address ID:',
          selectedAddress.id,
        );

        console.log(
          '[BOOKING] Resolved Rails address ID:',
          addressId,
        );

        /**
         * If no numeric Rails ID exists,
         * DO NOT submit the booking.
         */
        if (
          addressId === null
        ) {
          const message =
            'The selected address does not contain a valid Rails address ID. Please refresh your addresses or save the address again.';

          setErrorMessage(
            message,
          );

          Alert.alert(
            'Booking Error',
            message,
          );

          return;
        }

        /**
         * ----------------------------------------------
         * PROVIDER ID
         * ----------------------------------------------
         */
        const providerId =
          Number(
            booking.providerId,
          );

        if (
          !Number.isFinite(
            providerId,
          ) ||
          providerId <= 0
        ) {
          const message =
            'The selected provider is invalid.';

          setErrorMessage(
            message,
          );

          Alert.alert(
            'Booking Error',
            message,
          );

          return;
        }

        /**
         * ----------------------------------------------
         * SERVICE CATEGORY ID
         * ----------------------------------------------
         */
        const serviceCategoryId =
          Number(
            booking.service
              .serviceCategoryId,
          );

        if (
          !Number.isFinite(
            serviceCategoryId,
          ) ||
          serviceCategoryId <= 0
        ) {
          const message =
            'The selected service category is invalid.';

          setErrorMessage(
            message,
          );

          Alert.alert(
            'Booking Error',
            message,
          );

          return;
        }

        /**
         * ----------------------------------------------
         * DATE/TIME
         * ----------------------------------------------
         */
        const scheduledAt =
          buildScheduledAt(
            booking.date,
            booking.time,
          );

        if (
          !scheduledAt
        ) {
          const message =
            'The selected date or time is invalid. Please select it again.';

          setErrorMessage(
            message,
          );

          Alert.alert(
            'Invalid Date & Time',
            message,
          );

          return;
        }

        /**
         * ----------------------------------------------
         * ESTIMATED DURATION
         * ----------------------------------------------
         */
        const estimatedDuration =
          Number(
            booking.service
              .durationMinutes,
          );

        if (
          !Number.isFinite(
            estimatedDuration,
          ) ||
          estimatedDuration <= 0
        ) {
          const message =
            'The selected service does not have a valid duration.';

          setErrorMessage(
            message,
          );

          Alert.alert(
            'Booking Error',
            message,
          );

          return;
        }

        /**
         * ----------------------------------------------
         * ESTIMATED PRICE
         * ----------------------------------------------
         */
        const estimatedPrice =
          Number(
            booking.total,
          );

        if (
          !Number.isFinite(
            estimatedPrice,
          ) ||
          estimatedPrice < 0
        ) {
          const message =
            'The booking price is invalid.';

          setErrorMessage(
            message,
          );

          Alert.alert(
            'Booking Error',
            message,
          );

          return;
        }

        /**
         * ----------------------------------------------
         * CUSTOMER DESCRIPTION
         * ----------------------------------------------
         */
        const descriptionParts =
          [
            booking.problemDescription,
            booking.additionalInstructions,
            booking.notes,
          ]
            .map(
              value =>
                value?.trim(),
            )
            .filter(
              Boolean,
            ) as string[];

        const customerDescription =
          descriptionParts.join(
            '\n\n',
          ) ||
          `Booking request for ${booking.service.name}`;

        /**
         * ==================================================
         * FINAL RAILS PAYLOAD
         * ==================================================
         */
        const payload = {
          booking: {
            provider_id:
              providerId,

            service_category_id:
              serviceCategoryId,

            /**
             * IMPORTANT:
             * This is the REAL numeric Rails ID.
             */
            address_id:
              addressId,

            scheduled_at:
              scheduledAt,

            estimated_duration:
              estimatedDuration,

            customer_description:
              customerDescription,

            estimated_price:
              estimatedPrice,
          },
        };

        /**
         * ==================================================
         * EXACT JSON LOG
         * ==================================================
         *
         * This is immediately before the POST request.
         */
        console.log(
          '==================================================',
        );

        console.log(
          '[BOOKING] EXACT JSON PAYLOAD BEFORE POST:',
        );

        console.log(
          JSON.stringify(
            payload,
            null,
            2,
          ),
        );

        console.log(
          '==================================================',
        );

        try {
          /**
           * ----------------------------------------------
           * POST BOOKING
           * ----------------------------------------------
           */
          const response =
            await createBooking(
              payload,
            ).unwrap();

          /**
           * ----------------------------------------------
           * CREATED BOOKING
           * ----------------------------------------------
           */
          const createdBooking =
            response?.booking;

          if (
            !createdBooking?.id
          ) {
            throw new Error(
              'Booking was created but the server did not return a booking ID.',
            );
          }

          /**
           * Save REAL Rails booking ID.
           */
          dispatch(
            setBookingId(
              String(
                createdBooking.id,
              ),
            ),
          );

          /**
           * Save backend status.
           */
          dispatch(
            setBookingStatus(
              createdBooking.status as any,
            ),
          );

          /**
           * Navigate to success.
           */
          navigation.replace(
            'BookingSuccess',
          );
        } catch (
          error: any
        ) {
          console.error(
            '[BOOKING] Create booking failed:',
            error,
          );

          const message =
            error instanceof Error
              ? error.message
              : getBookingErrorMessage(
                  error,
                );

          setErrorMessage(
            message,
          );

          Alert.alert(
            'Booking Failed',
            message,
          );
        }
      };

    /**
     * ======================================================
     * RENDER
     * ======================================================
     */
    return (
      <SafeAreaView
        style={
          styles.container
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
            disabled={
              submitting
            }
            style={[
              styles.backButton,
              submitting &&
                styles.disabledBackButton,
            ]}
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
              styles.title
            }
          >
            Review Booking
          </Text>

          <View
            style={
              styles.placeholder
            }
          />
        </View>

        <BookingProgress
          currentStep={4}
        />

        <ScrollView
          showsVerticalScrollIndicator={
            false
          }
          contentContainerStyle={
            styles.content
          }
        >
          <Text
            style={
              styles.heading
            }
          >
            Confirm your booking
          </Text>

          <Text
            style={
              styles.subtitle
            }
          >
            Please review your booking
            details before confirming.
          </Text>

          <BookingSummaryCard
            booking={
              booking
            }
          />

          {booking.notes ? (
            <View
              style={
                styles.notesCard
              }
            >
              <Text
                style={
                  styles.notesTitle
                }
              >
                Additional Notes
              </Text>

              <Text
                style={
                  styles.notes
                }
              >
                {
                  booking.notes
                }
              </Text>
            </View>
          ) : null}

          {errorMessage ? (
            <View
              style={
                styles.errorCard
              }
            >
              <Text
                style={
                  styles.errorTitle
                }
              >
                Booking could not be submitted
              </Text>

              <Text
                style={
                  styles.errorText
                }
              >
                {
                  errorMessage
                }
              </Text>
            </View>
          ) : null}

          <View
            style={
              styles.notice
            }
          >
            <Text
              style={
                styles.noticeIcon
              }
            >
              🔒
            </Text>

            <Text
              style={
                styles.noticeText
              }
            >
              Your booking information
              is securely submitted to
              the service provider.
            </Text>
          </View>
        </ScrollView>

        <View
          style={
            styles.bottom
          }
        >
          <View
            style={
              styles.totalRow
            }
          >
            <Text
              style={
                styles.totalLabel
              }
            >
              Total
            </Text>

            <Text
              style={
                styles.total
              }
            >
              Rs.{' '}
              {Number(
                booking.total ||
                  0,
              ).toFixed(2)}
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            disabled={
              submitting
            }
            onPress={
              handleConfirm
            }
            style={[
              styles.button,
              submitting &&
                styles.submittingButton,
            ]}
          >
            {submitting ? (
              <ActivityIndicator
                color={
                  colors.white
                }
              />
            ) : (
              <Text
                style={
                  styles.buttonText
                }
              >
                Confirm Booking
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  };

/**
 * ======================================================
 * STYLES
 * ======================================================
 */
const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        colors.background,
    },

    header: {
      height: 58,
      flexDirection:
        'row',
      alignItems:
        'center',
      justifyContent:
        'space-between',
      paddingHorizontal:
        spacing.md,
      borderBottomWidth:
        1,
      borderBottomColor:
        colors.border,
    },

    backButton: {
      width: 40,
      height: 40,
      justifyContent:
        'center',
      alignItems:
        'center',
    },

    disabledBackButton: {
      opacity: 0.5,
    },

    backIcon: {
      fontSize: 38,
      color:
        colors.text,
      fontWeight:
        '300',
    },

    title: {
      ...typography.bodyMedium,
      color:
        colors.text,
      fontWeight:
        '700',
    },

    placeholder: {
      width: 40,
    },

    content: {
      padding:
        spacing.lg,
      paddingBottom:
        150,
    },

    heading: {
      ...typography.h2,
      color:
        colors.text,
      marginTop:
        spacing.md,
    },

    subtitle: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      marginTop:
        spacing.sm,
      marginBottom:
        spacing.xl,
    },

    notesCard: {
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 16,
      padding:
        spacing.md,
      marginTop:
        spacing.md,
    },

    notesTitle: {
      ...typography.bodySmall,
      color:
        colors.text,
      fontWeight:
        '700',
    },

    notes: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      lineHeight: 20,
      marginTop:
        spacing.sm,
    },

    errorCard: {
      backgroundColor:
        '#FEECEC',
      borderWidth: 1,
      borderColor:
        '#F5B5B5',
      borderRadius: 14,
      padding:
        spacing.md,
      marginTop:
        spacing.lg,
    },

    errorTitle: {
      ...typography.bodySmall,
      color:
        '#B42318',
      fontWeight:
        '700',
    },

    errorText: {
      ...typography.caption,
      color:
        '#8A1C13',
      marginTop:
        spacing.xs,
      lineHeight: 18,
    },

    notice: {
      flexDirection:
        'row',
      alignItems:
        'center',
      backgroundColor:
        colors.primaryLight,
      borderRadius: 14,
      padding:
        spacing.md,
      marginTop:
        spacing.lg,
    },

    noticeIcon: {
      fontSize: 18,
      marginRight:
        spacing.sm,
    },

    noticeText: {
      ...typography.caption,
      color:
        colors.textSecondary,
      flex: 1,
      lineHeight: 18,
    },

    bottom: {
      position:
        'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      padding:
        spacing.lg,
      backgroundColor:
        colors.surface,
      borderTopWidth:
        1,
      borderTopColor:
        colors.border,
    },

    totalRow: {
      flexDirection:
        'row',
      justifyContent:
        'space-between',
      alignItems:
        'center',
      marginBottom:
        spacing.sm,
    },

    totalLabel: {
      ...typography.bodyMedium,
      color:
        colors.text,
      fontWeight:
        '700',
    },

    total: {
      ...typography.h2,
      color:
        colors.primary,
    },

    button: {
      height: 54,
      borderRadius: 14,
      backgroundColor:
        colors.primary,
      alignItems:
        'center',
      justifyContent:
        'center',
    },

    submittingButton: {
      opacity: 0.8,
    },

    buttonText: {
      ...typography.button,
      color:
        colors.white,
    },
  });

export default BookingSummaryScreen;