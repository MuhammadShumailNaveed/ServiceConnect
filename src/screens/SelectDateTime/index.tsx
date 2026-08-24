import React, {
  useEffect,
  useMemo,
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
  useGetProviderAvailabilityQuery,
} from '../../api/endpoints/providerApi';

import BookingProgress from '../../components/BookingProgress';

import DateSelector from '../../components/DateSlotSelector';

import TimeSlotSelector from '../../components/TimeSlotSelector';

import type {
  BookingTimeSlot,
} from '../../types/bookings';

import type {
  RootStackParamList,
} from '../../navigation/types';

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


const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];


const formatApiTime = (
  value: string,
): string => {

  const date =
    new Date(value);

  if (
    !Number.isNaN(
      date.getTime(),
    )
  ) {

    return date.toLocaleTimeString(
      [],
      {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      },
    );

  }

  return value;
};


const timeToMinutes = (
  value?: string,
): number | null => {

  if (!value) {
    return null;
  }

  const match =
    value.match(
      /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i,
    );

  if (!match) {
    return null;
  }

  let hours =
    Number(match[1]);

  const minutes =
    Number(match[2]);

  const period =
    match[3].toUpperCase();

  if (
    period === 'AM' &&
    hours === 12
  ) {
    hours = 0;
  }

  if (
    period === 'PM' &&
    hours !== 12
  ) {
    hours += 12;
  }

  return (
    hours * 60 +
    minutes
  );
};


const minutesToTime = (
  totalMinutes: number,
): string => {

  const hours24 =
    Math.floor(
      totalMinutes / 60,
    );

  const minutes =
    totalMinutes % 60;

  const period =
    hours24 >= 12
      ? 'PM'
      : 'AM';

  let hours12 =
    hours24 % 12;

  if (
    hours12 === 0
  ) {
    hours12 = 12;
  }

  return (
    `${String(hours12).padStart(2, '0')}:` +
    `${String(minutes).padStart(2, '0')} ` +
    `${period}`
  );
};


const dateFromValue = (
  value: string,
): Date => {

  const [
    year,
    month,
    day,
  ] = value
    .split('-')
    .map(Number);

  return new Date(
    year,
    month - 1,
    day,
  );
};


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


    const {
      data:
        providerAvailability = [],
      isLoading:
        availabilityLoading,
      isError:
        availabilityError,
      refetch:
        refetchAvailability,
    } =
      useGetProviderAvailabilityQuery(
        booking.providerId ?? '',
        {
          skip:
            !booking.providerId,
        },
      );



    const provider =
      useMemo(() => {

        if (
          !booking.providerId
        ) {
          return undefined;
        }

        return {
          id:
            booking.providerId,

          name:
            booking.providerName ??
            'Service Provider',

          availability:
            providerAvailability.map(
              item => ({
                day:
                  item.day,

                isAvailable:
                  item.isAvailable,

                startTime:
                  item.startTime
                    ? formatApiTime(
                        item.startTime,
                      )
                    : '',

                endTime:
                  item.endTime
                    ? formatApiTime(
                        item.endTime,
                      )
                    : '',
              }),
            ),
        };

      }, [
        booking.providerId,
        booking.providerName,
        providerAvailability,
      ]);

//dates available
    const isDateAvailable =
      (
        dateValue: string,
      ): boolean => {

        if (
          !provider ||
          availabilityLoading ||
          availabilityError
        ) {
          return false;
        }

        const date =
          dateFromValue(
            dateValue,
          );

        const dayName =
          DAY_NAMES[
            date.getDay()
          ];

        const availability =
          provider.availability.find(
            item =>
              item.day ===
              dayName,
          );

        return Boolean(
          availability?.isAvailable,
        );
      };


//select day and availability
    const selectedDayAvailability =
      useMemo(() => {

        if (
          !provider ||
          !booking.date
        ) {
          return undefined;
        }

        const date =
          dateFromValue(
            booking.date,
          );

        const dayName =
          DAY_NAMES[
            date.getDay()
          ];

        return provider.availability.find(
          item =>
            item.day ===
            dayName,
        );

      }, [
        provider,
        booking.date,
      ]);



    const timeSlots =
      useMemo<BookingTimeSlot[]>(
        () => {

          if (
            !selectedDayAvailability ||
            !selectedDayAvailability.isAvailable ||
            !selectedDayAvailability.startTime ||
            !selectedDayAvailability.endTime
          ) {
            return [];
          }

          const start =
            timeToMinutes(
              selectedDayAvailability.startTime,
            );

          const end =
            timeToMinutes(
              selectedDayAvailability.endTime,
            );

          if (
            start === null ||
            end === null ||
            start >= end
          ) {
            return [];
          }

          const slots:
            BookingTimeSlot[] = [];

          for (
            let minutes =
              start;

            minutes < end;

            minutes += 60
          ) {

            slots.push({
              id:
                `slot_${minutes}`,

              time:
                minutesToTime(
                  minutes,
                ),

              available:
                true,
            });

          }

          return slots;

        },
        [
          selectedDayAvailability,
        ],
      );



    useEffect(() => {

      if (
        !booking.time
      ) {
        return;
      }

      const stillAvailable =
        timeSlots.some(
          slot =>
            slot.available &&
            slot.time ===
              booking.time,
        );

      if (
        !stillAvailable
      ) {

        dispatch(
          setTime(''),
        );

      }

    }, [
      booking.time,
      timeSlots,
      dispatch,
    ]);



    const handleDateSelect =
      (
        date: string,
      ) => {

        if (
          availabilityLoading ||
          availabilityError
        ) {
          return;
        }

        if (
          !isDateAvailable(date)
        ) {
          dispatch(
            setTime(''),
          );
        }

        dispatch(
          setDate(
            date,
          ),
        );

      };



    const handleTimeSelect =
      (
        time: string,
      ) => {

        const valid =
          timeSlots.some(
            slot =>
              slot.available &&
              slot.time ===
                time,
          );

        if (!valid) {
          return;
        }

        dispatch(
          setTime(
            time,
          ),
        );

      };



    const handleContinue =
      () => {

        if (
          !booking.date ||
          !booking.time ||
          !selectedDayAvailability?.isAvailable
        ) {
          return;
        }

        const validTime =
          timeSlots.some(
            slot =>
              slot.available &&
              slot.time ===
                booking.time,
          );

        if (!validTime) {
          return;
        }

        navigation.navigate(
          'ServiceLocation',
        );

      };


    if (
      !provider
    ) {

      return (
        <SafeAreaView
          style={
            styles.container
          }
        >

          <View
            style={
              styles.emptyContainer
            }
          >

            <Text
              style={
                styles.emptyIcon
              }
            >
              ⚠️
            </Text>

            <Text
              style={
                styles.emptyTitle
              }
            >
              Provider unavailable
            </Text>

            <Text
              style={
                styles.emptyText
              }
            >
              We couldn't determine
              the provider availability
              for this booking.
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                navigation.goBack()
              }
              style={
                styles.emptyButton
              }
            >

              <Text
                style={
                  styles.emptyButtonText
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
      availabilityError
    ) {

      return (
        <SafeAreaView
          style={
            styles.container
          }
        >

          <View
            style={
              styles.emptyContainer
            }
          >

            <Text
              style={
                styles.emptyIcon
              }
            >
              ⚠️
            </Text>

            <Text
              style={
                styles.emptyTitle
              }
            >
              Unable to load availability
            </Text>

            <Text
              style={
                styles.emptyText
              }
            >
              We couldn't load this
              provider's availability.
              Please try again.
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                refetchAvailability()
              }
              style={
                styles.emptyButton
              }
            >

              <Text
                style={
                  styles.emptyButtonText
                }
              >
                Try Again
              </Text>

            </TouchableOpacity>

          </View>

        </SafeAreaView>
      );

    }



    if (
      availabilityLoading
    ) {

      return (
        <SafeAreaView
          style={
            styles.container
          }
        >

          <View
            style={
              styles.emptyContainer
            }
          >

            <Text
              style={
                styles.emptyIcon
              }
            >
              🕐
            </Text>

            <Text
              style={
                styles.emptyTitle
              }
            >
              Loading availability
            </Text>

            <Text
              style={
                styles.emptyText
              }
            >
              Checking{' '}
              {provider.name}'s
              available days and
              times.
            </Text>

          </View>

        </SafeAreaView>
      );

    }



    return (
      <SafeAreaView
        style={
          styles.container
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
              styles.title
            }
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
            style={
              styles.heading
            }
          >
            Select a date
          </Text>


          <Text
            style={
              styles.subtitle
            }
          >
            Choose when you would
            like the service from{' '}
            {provider.name}.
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
              onSelect={
                handleDateSelect
              }
            />

          </ScrollView>


          {booking.date &&
            !selectedDayAvailability?.isAvailable && (

            <View
              style={
                styles.messageCard
              }
            >

              <Text
                style={
                  styles.messageIcon
                }
              >
                ℹ️
              </Text>

              <Text
                style={
                  styles.unavailableText
                }
              >
                {provider.name} is not
                available on the selected
                date. Please choose another
                date.
              </Text>

            </View>

          )}


          {booking.date &&
            selectedDayAvailability?.isAvailable &&
            timeSlots.length === 0 && (

            <View
              style={
                styles.messageCard
              }
            >

              <Text
                style={
                  styles.messageIcon
                }
              >
                ℹ️
              </Text>

              <Text
                style={
                  styles.unavailableText
                }
              >
                No time slots are
                available for this date.
                Please choose another
                date.
              </Text>

            </View>

          )}


          {booking.date &&
            selectedDayAvailability?.isAvailable &&
            timeSlots.length > 0 && (

            <>

              <Text
                style={
                  styles.timeHeading
                }
              >
                Select a time
              </Text>

              <TimeSlotSelector
                slots={
                  timeSlots
                }
                selectedTime={
                  booking.time
                }
                onSelect={
                  handleTimeSelect
                }
              />

            </>

          )}

        </ScrollView>


        {/* BOTTOM */}

        <View
          style={
            styles.bottom
          }
        >

          <TouchableOpacity
            activeOpacity={0.8}
            disabled={
              !booking.date ||
              !booking.time ||
              !selectedDayAvailability?.isAvailable ||
              timeSlots.length === 0
            }
            onPress={
              handleContinue
            }
            style={[
              styles.button,

              (
                !booking.date ||
                !booking.time ||
                !selectedDayAvailability?.isAvailable ||
                timeSlots.length === 0
              ) &&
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
      backgroundColor:
        colors.surface,
      borderBottomWidth:
        1,
      borderBottomColor:
        colors.border,
    },

    backButton: {
      width: 40,
      height: 40,
      alignItems:
        'center',
      justifyContent:
        'center',
    },

    backIcon: {
      fontSize: 38,
      lineHeight: 40,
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
      marginBottom:
        spacing.xs,
    },

    subtitle: {
      ...typography.body,
      color:
        colors.textSecondary,
      marginBottom:
        spacing.lg,
      lineHeight: 21,
    },

    dateContainer: {
      paddingBottom:
        spacing.lg,
    },

    timeHeading: {
      ...typography.h3,
      color:
        colors.text,
      marginTop:
        spacing.md,
      marginBottom:
        spacing.md,
    },

    messageCard: {
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 14,
      padding:
        spacing.lg,
      marginTop:
        spacing.md,
      flexDirection:
        'row',
      alignItems:
        'flex-start',
    },

    messageIcon: {
      fontSize: 20,
      marginRight:
        spacing.sm,
    },

    unavailableText: {
      flex: 1,
      ...typography.body,
      color:
        colors.textSecondary,
      lineHeight: 21,
    },

    emptyContainer: {
      flex: 1,
      alignItems:
        'center',
      justifyContent:
        'center',
      padding:
        spacing.xl,
    },

    emptyIcon: {
      fontSize: 48,
      marginBottom:
        spacing.md,
    },

    emptyTitle: {
      ...typography.h3,
      color:
        colors.text,
      textAlign:
        'center',
      marginBottom:
        spacing.sm,
    },

    emptyText: {
      ...typography.body,
      color:
        colors.textSecondary,
      textAlign:
        'center',
      lineHeight: 21,
      marginBottom:
        spacing.lg,
    },

    emptyButton: {
      minHeight: 48,
      paddingHorizontal:
        spacing.xl,
      borderRadius: 12,
      backgroundColor:
        colors.primary,
      alignItems:
        'center',
      justifyContent:
        'center',
    },

    emptyButtonText: {
      color:
        colors.white,
      fontSize: 15,
      fontWeight:
        '700',
    },

    bottom: {
      padding:
        spacing.lg,
      paddingBottom:
        spacing.lg,
      backgroundColor:
        colors.surface,
      borderTopWidth:
        1,
      borderTopColor:
        colors.border,
    },

    button: {
      minHeight: 52,
      borderRadius: 14,
      backgroundColor:
        colors.primary,
      alignItems:
        'center',
      justifyContent:
        'center',
    },

    disabledButton: {
      opacity: 0.45,
    },

    buttonText: {
      color:
        colors.white,
      fontSize: 16,
      fontWeight:
        '700',
    },

  });


export default SelectDateTimeScreen;