import React from 'react';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  CommonActions,
  useNavigation,
} from '@react-navigation/native';

import {
  useSelector,
} from 'react-redux';

import {
  RootState,
} from '../../store/store';
import { styles } from './style';
const BookingSuccessScreen =
  () => {
    const navigation =
      useNavigation();

    const booking =
      useSelector(
        (state: RootState) =>
          state.booking,
      );

    const handleDone =
      () => {
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              {
                name: 'Home',
              },
            ],
          }),
        );
      };

    return (
      <SafeAreaView
        style={styles.container}
      >
        <View
          style={
            styles.content
          }
        >
          <View
            style={
              styles.successCircle
            }
          >
            <Text
              style={
                styles.check
              }
            >
              ✓
            </Text>
          </View>

          <Text
            style={
              styles.title
            }
          >
            Booking Confirmed!
          </Text>

          <Text
            style={
              styles.subtitle
            }
          >
            Your booking has been
            successfully submitted.
          </Text>

          <View
            style={
              styles.card
            }
          >
            <Text
              style={
                styles.cardLabel
              }
            >
              Booking ID
            </Text>

            <Text
              style={
                styles.bookingId
              }
            >
              {booking.bookingId ??
                'Pending'}
            </Text>

            <View
              style={
                styles.divider
              }
            />

            <Text
              style={
                styles.cardLabel
              }
            >
              Provider
            </Text>

            <Text
              style={
                styles.value
              }
            >
              {booking.providerName ??
                'Service Provider'}
            </Text>

            <View
              style={
                styles.divider
              }
            />

            <Text
              style={
                styles.cardLabel
              }
            >
              Service
            </Text>

            <Text
              style={
                styles.value
              }
            >
              {
                booking.service
                  ?.name
              }
            </Text>

            <View
              style={
                styles.divider
              }
            />

            <Text
              style={
                styles.cardLabel
              }
            >
              Date & Time
            </Text>

            <Text
              style={
                styles.value
              }
            >
              {booking.date}{' '}
              • {booking.time}
            </Text>
          </View>

          <Text
            style={
              styles.info
            }
          >
            The provider will receive your
            booking request and you'll be
            notified when the booking status
            changes.
          </Text>
        </View>

        <View
          style={
            styles.bottom
          }
        >
          <TouchableOpacity
            onPress={
              handleDone
            }
            style={
              styles.button
            }
          >
            <Text
              style={
                styles.buttonText
              }
            >
              Back to Home
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  };


export default BookingSuccessScreen;