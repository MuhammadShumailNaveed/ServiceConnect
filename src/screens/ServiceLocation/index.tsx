import React, {
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  ActivityIndicator,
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
  setBookingAddress,
  setNotes,
} from '../../store/bookingSlice';

import {
  setAddresses,
  selectAddress,
} from '../../store/addressSlice';

import {
  useGetAddressesQuery,
} from '../../api/endpoints/addressApi';

import BookingProgress from '../../components/BookingProgress';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

import type {
  RootStackParamList,
} from '../../navigation/types';

import type {
  Address,
} from '../../types/address';



type Navigation =
  NativeStackNavigationProp<
    RootStackParamList,
    'ServiceLocation'
  >;



const ServiceLocationScreen =
  () => {

    const navigation =
      useNavigation<Navigation>();

    const dispatch =
      useDispatch();


    /*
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


//loading address from backend
    const {
      data:
        apiAddresses,
      isLoading:
        addressesLoading,
      isFetching:
        addressesFetching,
      error:
        addressesError,
    } =
      useGetAddressesQuery();

//api resposnses saving into redux

    useEffect(() => {

      if (
        apiAddresses &&
        apiAddresses.length > 0
      ) {

        console.log(
          '[ADDRESS] Rails addresses:',
          JSON.stringify(
            apiAddresses,
            null,
            2,
          ),
        );

        console.log(
          '[ADDRESS] Rails IDs:',
          apiAddresses.map(
            address =>
              address.railsId,
          ),
        );

        dispatch(
          setAddresses(
            apiAddresses,
          ),
        );
      }

    }, [
      apiAddresses,
      dispatch,
    ]);



    const [
      notes,
      setLocalNotes,
    ] = useState(
      booking.notes ?? '',
    );

//selected address

    const selectedAddress =
      useMemo(() => {


        if (
          selectedAddressId
        ) {

          const address =
            addresses.find(
              item =>
                item.id ===
                selectedAddressId,
            );

          if (
            address
          ) {
            return address;
          }
        }


        /*
         * 2. Address stored in booking
         */

        if (
          booking.location
            ?.addressId
        ) {

          const address =
            addresses.find(
              item =>
                item.id ===
                String(
                  booking.location
                    ?.addressId,
                ),
            );

          if (
            address
          ) {
            return address;
          }
        }


        /*
         * 3. Backend default address
         */

        return addresses.find(
          item =>
            item.isDefault,
        );

      }, [
        addresses,
        selectedAddressId,
        booking.location?.addressId,
      ]);


//default address selection
    useEffect(() => {

      if (
        !selectedAddress
      ) {
        return;
      }

      /*
       * Make sure Redux selection follows
       * the actual selected address.
       */

      if (
        selectedAddressId !==
        selectedAddress.id
      ) {

        dispatch(
          selectAddress(
            selectedAddress.id,
          ),
        );
      }

    }, [
      selectedAddress,
      selectedAddressId,
      dispatch,
    ]);

//change address

    const handleChangeAddress =
      () => {

        navigation.navigate(
          'AddressList',
          {
            returnTo:
              'ServiceLocation',
          },
        );
      };



    const handleContinue =
      () => {

        if (
          !selectedAddress
        ) {
          return;
        }


        /*
         * IMPORTANT:
         *
         * Save the frontend address ID.
         *
         * Because our mapper sets:
         *
         * id = "5"
         *
         * railsId = 5
         */

        dispatch(
          setBookingAddress({
            addressId:
              Number(
                selectedAddress.id,
              ),

            addressLine:
              selectedAddress.addressLine,

            city:
              selectedAddress.city,
          }),
        );


        /*
         * Save notes.
         */

        dispatch(
          setNotes(
            notes.trim(),
          ),
        );


        /*
         * Debug.
         */

        console.log(
          '[SERVICE LOCATION] Selected address:',
          JSON.stringify(
            selectedAddress,
            null,
            2,
          ),
        );

        console.log(
          '[SERVICE LOCATION] Frontend address ID:',
          selectedAddress.id,
        );

        console.log(
          '[SERVICE LOCATION] Rails address ID:',
          selectedAddress.railsId,
        );


        /*
         * Continue.
         */

        navigation.navigate(
          'BookingSummary',
        );
      };



    const hasAddress =
      Boolean(
        selectedAddress,
      );

    const loading =
      addressesLoading ||
      addressesFetching;



    return (
      <SafeAreaView
        style={
          styles.container
        }
      >

        <KeyboardAvoidingView
          style={
            styles.keyboard
          }

          behavior={
            Platform.OS === 'ios'
              ? 'padding'
              : undefined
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
              Service Location
            </Text>


            <View
              style={
                styles.placeholder
              }
            />

          </View>


          {/* PROGRESS */}

          <BookingProgress
            currentStep={3}
          />


          {/* CONTENT */}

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
              Select the address where the
              provider should perform the
              service.
            </Text>


            {/* ADDRESS */}

            <Text
              style={
                styles.label
              }
            >
              Service Address
            </Text>


            {loading ? (

              <View
                style={
                  styles.loadingCard
                }
              >

                <ActivityIndicator
                  size="small"
                  color={
                    colors.primary
                  }
                />

                <Text
                  style={
                    styles.loadingText
                  }
                >
                  Loading your saved addresses...
                </Text>

              </View>

            ) : selectedAddress ? (

              <View
                style={
                  styles.addressCard
                }
              >

                <View
                  style={
                    styles.addressIconContainer
                  }
                >

                  <Text
                    style={
                      styles.addressIcon
                    }
                  >
                    {
                      selectedAddress.type ===
                      'home'
                        ? '⌂'
                        : selectedAddress.type ===
                          'work'
                        ? '▣'
                        : '●'
                    }
                  </Text>

                </View>


                <View
                  style={
                    styles.addressInfo
                  }
                >

                  <View
                    style={
                      styles.addressTitleRow
                    }
                  >

                    <Text
                      style={
                        styles.addressLabel
                      }
                    >
                      {
                        selectedAddress.label ||
                        'Address'
                      }
                    </Text>


                    {selectedAddress.isDefault && (

                      <View
                        style={
                          styles.defaultBadge
                        }
                      >

                        <Text
                          style={
                            styles.defaultBadgeText
                          }
                        >
                          Default
                        </Text>

                      </View>

                    )}

                  </View>


                  <Text
                    style={
                      styles.addressLine
                    }
                  >
                    {
                      selectedAddress.addressLine
                    }
                  </Text>


                  <Text
                    style={
                      styles.cityLine
                    }
                  >
                    {
                      selectedAddress.city
                    }

                    {selectedAddress.postalCode
                      ? `, ${selectedAddress.postalCode}`
                      : ''}
                  </Text>

                </View>


                <View
                  style={
                    styles.selectedIndicator
                  }
                >

                  <Text
                    style={
                      styles.checkmark
                    }
                  >
                    ✓
                  </Text>

                </View>

              </View>

            ) : (

              <View
                style={
                  styles.noAddressCard
                }
              >

                <Text
                  style={
                    styles.noAddressIcon
                  }
                >
                  📍
                </Text>


                <Text
                  style={
                    styles.noAddressTitle
                  }
                >
                  No address selected
                </Text>


                <Text
                  style={
                    styles.noAddressText
                  }
                >
                  Select a saved address before
                  continuing with your booking.
                </Text>

                {addressesError ? (

                  <Text
                    style={
                      styles.errorText
                    }
                  >
                    Unable to load saved addresses.
                  </Text>

                ) : null}

              </View>

            )}


            {/* CHANGE ADDRESS */}

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={
                handleChangeAddress
              }
              style={
                styles.changeAddressButton
              }
            >

              <Text
                style={
                  styles.changeAddressIcon
                }
              >
                {hasAddress
                  ? '↻'
                  : '+'}
              </Text>


              <Text
                style={
                  styles.changeAddressText
                }
              >
                {hasAddress
                  ? 'Change Address'
                  : 'Select Address'}
              </Text>

            </TouchableOpacity>


            {/* NOTES */}

            <Text
              style={
                styles.label
              }
            >
              Additional Notes
            </Text>


            <TextInput
              value={
                notes
              }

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


            <Text
              style={
                styles.notesHint
              }
            >
              Optional. You can mention access
              instructions, parking information,
              or anything else the provider
              should know.
            </Text>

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
                !hasAddress ||
                loading
              }

              onPress={
                handleContinue
              }

              style={[
                styles.button,

                (!hasAddress ||
                  loading) &&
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

//styling

const styles =
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor:
        colors.background,
    },

    keyboard: {
      flex: 1,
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
      justifyContent:
        'center',
      alignItems:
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
        130,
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
      lineHeight:
        20,
      marginBottom:
        spacing.xl,
    },

    label: {
      ...typography.bodySmall,
      color:
        colors.text,
      fontWeight:
        '700',
      marginBottom:
        spacing.xs,
      marginTop:
        spacing.md,
    },

    loadingCard: {
      minHeight: 100,
      padding:
        spacing.lg,
      borderWidth:
        1,
      borderColor:
        colors.border,
      borderRadius:
        14,
      backgroundColor:
        colors.surface,
      alignItems:
        'center',
      justifyContent:
        'center',
    },

    loadingText: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      marginTop:
        spacing.sm,
    },

    addressCard: {
      flexDirection:
        'row',
      alignItems:
        'center',
      minHeight:
        100,
      padding:
        spacing.md,
      borderWidth:
        1,
      borderColor:
        colors.primary,
      borderRadius:
        14,
      backgroundColor:
        colors.surface,
    },

    addressIconContainer: {
      width: 44,
      height: 44,
      borderRadius:
        22,
      alignItems:
        'center',
      justifyContent:
        'center',
      backgroundColor:
        colors.primaryLight,
      marginRight:
        spacing.md,
    },

    addressIcon: {
      fontSize: 22,
      color:
        colors.primary,
    },

    addressInfo: {
      flex: 1,
      paddingRight:
        spacing.sm,
    },

    addressTitleRow: {
      flexDirection:
        'row',
      alignItems:
        'center',
      marginBottom:
        4,
    },

    addressLabel: {
      ...typography.bodySmall,
      color:
        colors.text,
      fontWeight:
        '800',
    },

    defaultBadge: {
      marginLeft:
        spacing.xs,
      paddingHorizontal:
        spacing.xs,
      paddingVertical:
        2,
      borderRadius:
        6,
      backgroundColor:
        colors.primaryLight,
    },

    defaultBadgeText: {
      ...typography.caption,
      color:
        colors.primary,
      fontWeight:
        '800',
    },

    addressLine: {
      ...typography.bodySmall,
      color:
        colors.text,
      lineHeight:
        20,
    },

    cityLine: {
      ...typography.caption,
      color:
        colors.textSecondary,
      marginTop:
        2,
    },

    selectedIndicator: {
      width: 26,
      height: 26,
      borderRadius:
        13,
      alignItems:
        'center',
      justifyContent:
        'center',
      backgroundColor:
        colors.primary,
    },

    checkmark: {
      color:
        colors.white,
      fontSize: 15,
      fontWeight:
        '800',
    },

    noAddressCard: {
      alignItems:
        'center',
      justifyContent:
        'center',
      padding:
        spacing.lg,
      borderWidth:
        1,
      borderColor:
        colors.border,
      borderRadius:
        14,
      backgroundColor:
        colors.surface,
    },

    noAddressIcon: {
      fontSize: 36,
      marginBottom:
        spacing.sm,
    },

    noAddressTitle: {
      ...typography.bodyMedium,
      color:
        colors.text,
      fontWeight:
        '800',
    },

    noAddressText: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      textAlign:
        'center',
      lineHeight:
        20,
      marginTop:
        spacing.xs,
    },

    errorText: {
      ...typography.caption,
      color:
        '#B42318',
      marginTop:
        spacing.sm,
      textAlign:
        'center',
    },

    changeAddressButton: {
      minHeight:
        48,
      borderWidth:
        1,
      borderColor:
        colors.primary,
      borderRadius:
        12,
      flexDirection:
        'row',
      alignItems:
        'center',
      justifyContent:
        'center',
      marginTop:
        spacing.md,
      backgroundColor:
        colors.surface,
    },

    changeAddressIcon: {
      fontSize: 20,
      color:
        colors.primary,
      marginRight:
        spacing.sm,
      fontWeight:
        '600',
    },

    changeAddressText: {
      ...typography.button,
      color:
        colors.primary,
    },

    input: {
      minHeight:
        52,
      borderWidth:
        1,
      borderColor:
        colors.border,
      borderRadius:
        13,
      backgroundColor:
        colors.surface,
      paddingHorizontal:
        spacing.md,
      paddingVertical:
        spacing.sm,
      color:
        colors.text,
      fontSize:
        14,
    },

    notesInput: {
      height:
        110,
      paddingTop:
        spacing.md,
    },

    notesHint: {
      ...typography.caption,
      color:
        colors.textSecondary,
      lineHeight:
        18,
      marginTop:
        spacing.xs,
    },

    bottom: {
      position:
        'absolute',
      bottom:
        0,
      left:
        0,
      right:
        0,
      padding:
        spacing.lg,
      backgroundColor:
        colors.surface,
      borderTopWidth:
        1,
      borderTopColor:
        colors.border,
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

    disabledButton: {
      opacity:
        0.45,
    },

    buttonText: {
      ...typography.button,
      color:
        colors.white,
    },

  });


export default ServiceLocationScreen;