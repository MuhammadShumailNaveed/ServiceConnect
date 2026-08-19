import React, {
  useEffect,
} from 'react';

import {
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

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  RootState,
} from '../../store/store';

import {
  initializeBooking,
  setService,
} from '../../store/bookingSlice';

import {
  mockBookingServices,
} from '../../mocks/booking.mock';

import BookingProgress from '../../components/BookingProgress';

import BookingServiceCard from '../../components/BookingServiceCard';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

interface RouteParams {
  providerId: string;
  providerName?: string;
}

const SelectServiceScreen =
  () => {
    const navigation =
      useNavigation();

    const route = useRoute();

    const dispatch =
      useDispatch();

    const {
      providerId,
      providerName,
    } =
      route.params as RouteParams;

    const booking =
      useSelector(
        (state: RootState) =>
          state.booking,
      );

    useEffect(() => {
      if (
        booking.providerId !==
        providerId
      ) {
        dispatch(
          initializeBooking({
            providerId,
            providerName,
          }),
        );
      }
    }, [
      providerId,
      providerName,
      booking.providerId,
      dispatch,
    ]);

    const handleContinue =
      () => {
        if (
          !booking.service
        ) {
          return;
        }

        navigation.navigate(
          'SelectDateTime' as never,
        );
      };

    return (
      <SafeAreaView
        style={styles.container}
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
            Book Service
          </Text>

          <View
            style={
              styles.placeholder
            }
          />
        </View>

        <BookingProgress
          currentStep={1}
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
            Choose a service
          </Text>

          <Text
            style={
              styles.subtitle
            }
          >
            Select the service you
            want to book with{' '}
            {providerName ??
              'this provider'}.
          </Text>

          <View
            style={
              styles.services
            }
          >
            {mockBookingServices.map(
              service => (
                <BookingServiceCard
                  key={
                    service.id
                  }
                  service={
                    service
                  }
                  selected={
                    booking.service
                      ?.id ===
                    service.id
                  }
                  onPress={() =>
                    dispatch(
                      setService(
                        service,
                      ),
                    )
                  }
                />
              ),
            )}
          </View>
        </ScrollView>

        <View
          style={
            styles.bottom
          }
        >
          <TouchableOpacity
            disabled={
              !booking.service
            }
            onPress={
              handleContinue
            }
            style={[
              styles.button,
              !booking.service &&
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      colors.background,
  },

  header: {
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
  },

  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backIcon: {
    fontSize: 38,
    color: colors.text,
    fontWeight: '300',
  },

  title: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '700',
  },

  placeholder: {
    width: 40,
  },

  content: {
    padding: spacing.lg,
    paddingBottom: 120,
  },

  heading: {
    ...typography.h2,
    color: colors.text,
    marginTop: spacing.md,
  },

  subtitle: {
    ...typography.bodySmall,
    color:
      colors.textSecondary,
    marginTop: spacing.sm,
    lineHeight: 20,
  },

  services: {
    marginTop: spacing.xl,
  },

  bottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    backgroundColor:
      colors.surface,
    borderTopWidth: 1,
    borderTopColor:
      colors.border,
  },

  button: {
    height: 54,
    borderRadius: 14,
    backgroundColor:
      colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.45,
  },

  buttonText: {
    ...typography.button,
    color: colors.white,
  },
});

export default SelectServiceScreen;