import React from 'react';

import {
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
  setDate,
  setTime,
} from '../../store/bookingSlice';

import {
  mockTimeSlots,
} from '../../mocks/booking.mock';

import BookingProgress from '../../components/BookingProgress';

import DateSelector from '../../components/DateSlotSelector';

import TimeSlotSelector from '../../components/TimeSlotSelector';

import type {
  RootStackParamList,
} from '../../navigation/types';

import { styles } from './style';

type NavigationProp =
  NativeStackNavigationProp<
    RootStackParamList
  >;

const SelectDateTimeScreen =
  () => {
    const navigation =
      useNavigation<NavigationProp>();

    const dispatch =
      useDispatch();

    const booking =
      useSelector(
        (state: RootState) =>
          state.booking,
      );

    const handleContinue =
      () => {
        if (
          !booking.date ||
          !booking.time
        ) {
          return;
        }

        navigation.navigate(
          'ServiceLocation',
        );
      };

    return (
      <SafeAreaView
        style={styles.container}
      >
        <View
          style={styles.header}
        >
          <TouchableOpacity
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
            style={styles.title}
          >
            Date & Time
          </Text>

          <View
            style={
              styles.placeholder
            }
          />
        </View>

        <BookingProgress
          currentStep={2}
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
            style={styles.heading}
          >
            Select a date
          </Text>

          <Text
            style={styles.subtitle}
          >
            Choose when you would
            like the service.
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={
              false
            }
            contentContainerStyle={
              styles.dateContainer
            }
          >
            <DateSelector
              selectedDate={
                booking.date
              }
              onSelect={date =>
                dispatch(
                  setDate(date),
                )
              }
            />
          </ScrollView>

          <Text
            style={
              styles.timeHeading
            }
          >
            Select a time
          </Text>

          <TimeSlotSelector
            slots={
              mockTimeSlots
            }
            selectedTime={
              booking.time
            }
            onSelect={time =>
              dispatch(
                setTime(time),
              )
            }
          />
        </ScrollView>

        <View
          style={styles.bottom}
        >
          <TouchableOpacity
            disabled={
              !booking.date ||
              !booking.time
            }
            onPress={
              handleContinue
            }
            style={[
              styles.button,
              (!booking.date ||
                !booking.time) &&
                styles.disabledButton,
            ]}
          >
            <Text
              style={
                styles.buttonText
              }
            >
              Continue
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  };

export default SelectDateTimeScreen;