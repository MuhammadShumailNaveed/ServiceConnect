import React from 'react';
import { formatPrice } from '../../utils/currency';
import {
  SafeAreaView,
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

import type {
  RootStackParamList,
} from '../../navigation/RootNavigator';
import {
  useSelector,
} from 'react-redux';

import {
  RootState,
} from '../../store/store';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

type NavigationProp =
  NativeStackNavigationProp<
    RootStackParamList
  >;
const BookingSuccessScreen =
  () => {

const navigation =
  useNavigation<NavigationProp>();
    /*
     * ==================================================
     * BOOKING STATE
     * ==================================================
     */

    const booking =
      useSelector(
        (state: RootState) =>
          state.booking,
      );


    /*
     * ==================================================
     * BACK TO HOME
     * ==================================================
     */
const handleDone = () => {
  navigation.navigate('MainTabs');
};

    /*
     * ==================================================
     * FALLBACK VALUES
     * ==================================================
     */

    const bookingId =
      booking.bookingId ??
      'Pending';

    const providerName =
      booking.providerName ??
      'Service Provider';

    const serviceName =
      booking.service?.name ??
      'Selected Service';

    const date =
      booking.date ??
      'Selected Date';

    const time =
      booking.time ??
      'Selected Time';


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

        {/* ========================================== */}
        {/* CONTENT */}
        {/* ========================================== */}

        <View
          style={
            styles.content
          }
        >

          {/* ======================================== */}
          {/* SUCCESS ICON */}
          {/* ======================================== */}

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


          {/* ======================================== */}
          {/* TITLE */}
          {/* ======================================== */}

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


          {/* ======================================== */}
          {/* BOOKING DETAILS */}
          {/* ======================================== */}

          <View
            style={
              styles.card
            }
          >

            {/* BOOKING ID */}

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
              {bookingId}
            </Text>


            <View
              style={
                styles.divider
              }
            />


            {/* PROVIDER */}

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
              {providerName}
            </Text>


            <View
              style={
                styles.divider
              }
            />


            {/* SERVICE */}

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
              {serviceName}
            </Text>


            <View
              style={
                styles.divider
              }
            />


            {/* DATE & TIME */}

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
              {date} • {time}
            </Text>

          </View>


          {/* ======================================== */}
          {/* INFORMATION */}
          {/* ======================================== */}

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


        {/* ========================================== */}
        {/* BOTTOM ACTION */}
        {/* ========================================== */}

        <View
          style={
            styles.bottom
          }
        >

          <TouchableOpacity
            activeOpacity={
              0.8
            }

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


/*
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


    /*
     * -----------------------------------------------
     * CONTENT
     * -----------------------------------------------
     */

    content: {
      flex: 1,

      alignItems:
        'center',

      paddingHorizontal:
        spacing.lg,

      paddingTop:
        spacing.xxl * 2,
    },


    /*
     * -----------------------------------------------
     * SUCCESS ICON
     * -----------------------------------------------
     */

    successCircle: {
      width: 88,

      height: 88,

      borderRadius: 44,

      backgroundColor:
        colors.primaryLight,

      alignItems:
        'center',

      justifyContent:
        'center',
    },

    check: {
      fontSize: 48,

      color:
        colors.primary,

      fontWeight:
        '700',
    },


    /*
     * -----------------------------------------------
     * TITLE
     * -----------------------------------------------
     */

    title: {
      ...typography.h1,

      color:
        colors.text,

      textAlign:
        'center',

      marginTop:
        spacing.xl,
    },

    subtitle: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      textAlign:
        'center',

      marginTop:
        spacing.sm,
    },


    /*
     * -----------------------------------------------
     * BOOKING CARD
     * -----------------------------------------------
     */

    card: {
      width:
        '100%',

      backgroundColor:
        colors.surface,

      borderWidth:
        1,

      borderColor:
        colors.border,

      borderRadius:
        18,

      padding:
        spacing.lg,

      marginTop:
        spacing.xxl,
    },

    cardLabel: {
      ...typography.caption,

      color:
        colors.textMuted,
    },

    bookingId: {
      ...typography.bodyMedium,

      color:
        colors.primary,

      fontWeight:
        '800',

      marginTop:
        4,
    },

    value: {
      ...typography.bodySmall,

      color:
        colors.text,

      fontWeight:
        '600',

      marginTop:
        4,
    },

    divider: {
      height:
        1,

      backgroundColor:
        colors.border,

      marginVertical:
        spacing.md,
    },


    /*
     * -----------------------------------------------
     * INFORMATION
     * -----------------------------------------------
     */

    info: {
      ...typography.caption,

      color:
        colors.textSecondary,

      textAlign:
        'center',

      lineHeight:
        19,

      marginTop:
        spacing.lg,
    },


    /*
     * -----------------------------------------------
     * BOTTOM
     * -----------------------------------------------
     */

    bottom: {
      padding:
        spacing.lg,
    },

    button: {
      height:
        54,

      borderRadius:
        14,

      backgroundColor:
        colors.primary,

      alignItems:
        'center',

      justifyContent:
        'center',
    },

    buttonText: {
      ...typography.button,

      color:
        colors.white,
    },

  });


export default BookingSuccessScreen;