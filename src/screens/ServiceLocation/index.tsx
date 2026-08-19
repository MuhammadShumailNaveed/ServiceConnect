import React, {
  useState,
} from 'react';

import {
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
} from '@react-navigation/native';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  RootState,
} from '../../store/store';

import {
  setLocation,
  setNotes,
} from '../../store/bookingSlice';

import BookingProgress from '../../components/BookingProgress';

import {
  colors,
} from '../../themes/colors';

import { styles } from './style';
const ServiceLocationScreen =
  () => {
    const navigation =
      useNavigation();

    const dispatch =
      useDispatch();

    const booking =
      useSelector(
        (state: RootState) =>
          state.booking,
      );

    const [
      address,
      setAddress,
    ] = useState(
      booking.location
        ?.address ?? '',
    );

    const [
      city,
      setCity,
    ] = useState(
      booking.location
        ?.city ?? '',
    );

    const [
      notes,
      setLocalNotes,
    ] = useState(
      booking.notes,
    );

    const handleContinue =
      () => {
        if (
          !address.trim() ||
          !city.trim()
        ) {
          return;
        }

        dispatch(
          setLocation({
            address:
              address.trim(),
            city: city.trim(),
          }),
        );

        dispatch(
          setNotes(
            notes.trim(),
          ),
        );

        navigation.navigate(
          'BookingSummary' as never,
        );
      };

    return (
      <SafeAreaView
        style={styles.container}
      >
        <KeyboardAvoidingView
          style={
            styles.keyboard
          }
          behavior={
            Platform.OS ===
            'ios'
              ? 'padding'
              : undefined
          }
        >
          <View
            style={
              styles.header
            }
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
              style={
                styles.title
              }
            >
              Service Location
            </Text>

            <View
              style={
                styles.placeholder
              }
            />
          </View>

          <BookingProgress
            currentStep={3}
          />

          <ScrollView
            keyboardShouldPersistTaps="handled"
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
              Where is the service needed?
            </Text>

            <Text
              style={
                styles.subtitle
              }
            >
              Provide the location where
              the provider should perform
              the service.
            </Text>

            <Text
              style={
                styles.label
              }
            >
              Address
            </Text>

            <TextInput
              value={address}
              onChangeText={
                setAddress
              }
              placeholder="Enter your full address"
              placeholderTextColor={
                colors.textMuted
              }
              style={
                styles.input
              }
              multiline
            />

            <Text
              style={
                styles.label
              }
            >
              City
            </Text>

            <TextInput
              value={city}
              onChangeText={
                setCity
              }
              placeholder="Enter city"
              placeholderTextColor={
                colors.textMuted
              }
              style={
                styles.input
              }
            />

            <Text
              style={
                styles.label
              }
            >
              Additional Notes
            </Text>

            <TextInput
              value={notes}
              onChangeText={
                setLocalNotes
              }
              placeholder="Anything the provider should know?"
              placeholderTextColor={
                colors.textMuted
              }
              style={[
                styles.input,
                styles.notesInput,
              ]}
              multiline
              textAlignVertical="top"
            />
          </ScrollView>

          <View
            style={
              styles.bottom
            }
          >
            <TouchableOpacity
              disabled={
                !address.trim() ||
                !city.trim()
              }
              onPress={
                handleContinue
              }
              style={[
                styles.button,
                (!address.trim() ||
                  !city.trim()) &&
                  styles.disabledButton,
              ]}
            >
              <Text
                style={
                  styles.buttonText
                }
              >
                Review Booking
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  };

export default ServiceLocationScreen;