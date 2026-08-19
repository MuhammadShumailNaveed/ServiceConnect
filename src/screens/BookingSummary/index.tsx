import React, { useState } from 'react';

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
} from '@react-navigation/native';

import type {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  RootState,
} from '../../store/store';

import {
  setBookingId,
} from '../../store/bookingSlice';

import BookingProgress from '../../components/BookingProgress';

import BookingSummaryCard from '../../components/BookingSummaryCard';

import {
  colors,
} from '../../themes/colors';

import {
  RootStackParamList,
} from '../../navigation/RootNavigator';

import { styles } from './style';

type NavigationProp =
  NativeStackNavigationProp<
    RootStackParamList
  >;

const BookingSummaryScreen = () => {
  const navigation =
    useNavigation<NavigationProp>();

  const dispatch =
    useDispatch();

  const booking =
    useSelector(
      (state: RootState) =>
        state.booking,
    );

  const [
    submitting,
    setSubmitting,
  ] = useState(false);

  const handleConfirm =
    async () => {
      if (
        !booking.service ||
        !booking.date ||
        !booking.time ||
        !booking.location
      ) {
        return;
      }

      try {
        setSubmitting(true);

        /*
         * TEMPORARY MOCK SUBMISSION
         *
         * Later this section will become:
         *
         * await createBooking({
         *   providerId,
         *   serviceId,
         *   date,
         *   time,
         *   location,
         *   notes,
         * })
         */

        await new Promise<void>(
          resolve =>
            setTimeout(
              resolve,
              1200,
            ),
        );

        const bookingId =
          `BOOK-${Date.now()}`;

        dispatch(
          setBookingId(
            bookingId,
          ),
        );

        navigation.replace(
          'BookingSuccess',
        );
      } finally {
        setSubmitting(false);
      }
    };

  return (
    <SafeAreaView
      style={styles.container}
    >
      {/* Header */}

      <View
        style={
          styles.header
        }
      >
        <TouchableOpacity
          onPress={() =>
            navigation.goBack()
          }
          disabled={
            submitting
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

      {/* Progress */}

      <BookingProgress
        currentStep={4}
      />

      {/* Content */}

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
          booking={booking}
        />

        {/* Notes */}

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
              {booking.notes}
            </Text>
          </View>
        ) : null}

        {/* Security Notice */}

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

      {/* Bottom */}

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
            $
            {booking.total.toFixed(
              2,
            )}
          </Text>
        </View>

        <TouchableOpacity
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

export default BookingSummaryScreen;