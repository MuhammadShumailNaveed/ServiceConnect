import React, {
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useNavigation,
  useRoute,
} from '@react-navigation/native';

import type {
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  addAddress,
  updateAddress,
} from '../../store/addressSlice';

import {
  RootState,
} from '../../store/store';

import {
  AddressType,
} from '../../types/address';

import {
  RootStackParamList,
} from '../../navigation/RootNavigator';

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
  useCreateAddressMutation,
} from '../../api/endpoints/addressApi';
type Props =
  NativeStackScreenProps<
    RootStackParamList,
    'AddAddress'
  >;

const AddAddressScreen =
  () => {
    const navigation =
      useNavigation();

    const route =
      useRoute<Props['route']>();

    const dispatch =
      useDispatch();
    
    
    const [
  createAddress,
  {
    isLoading: creatingAddress,
  },
] =
  useCreateAddressMutation();
    const {
      addresses,
    } =
      useSelector(
        (
          state: RootState,
        ) =>
          state.addresses,
      );

    /**
     * ==================================================
     * EXISTING ADDRESS
     * ==================================================
     */
    const existingAddress =
      useMemo(
        () =>
          route.params?.addressId
            ? addresses.find(
                address =>
                  address.id ===
                  route.params
                    ?.addressId,
              )
            : undefined,
        [
          addresses,
          route.params?.addressId,
        ],
      );

    const isEditing =
      Boolean(
        existingAddress,
      );

    /**
     * ==================================================
     * FORM STATE
     * ==================================================
     */
    const [
      type,
      setType,
    ] =
      useState<AddressType>(
        existingAddress?.type ??
          'home',
      );

    const [
      addressLine,
      setAddressLine,
    ] =
      useState(
        existingAddress
          ?.addressLine ?? '',
      );

    const [
      city,
      setCity,
    ] =
      useState(
        existingAddress
          ?.city ?? '',
      );

    const [
      postalCode,
      setPostalCode,
    ] =
      useState(
        existingAddress
          ?.postalCode ?? '',
      );

    const [
      isDefault,
      setIsDefault,
    ] =
      useState(
        existingAddress
          ?.isDefault ?? false,
      );

    const [
      submitting,
      setSubmitting,
    ] =
      useState(false);

    const [
      error,
      setError,
    ] =
      useState('');

    /**
     * ==================================================
     * KEEP FORM IN SYNC WHEN EDITING
     * ==================================================
     */
    useEffect(
      () => {
        if (!existingAddress) {
          return;
        }

        setType(
          existingAddress.type,
        );

        setAddressLine(
          existingAddress.addressLine ??
            '',
        );

        setCity(
          existingAddress.city ??
            '',
        );

        setPostalCode(
          existingAddress.postalCode ??
            '',
        );

        setIsDefault(
          existingAddress.isDefault ??
            false,
        );
      },
      [existingAddress],
    );

    /**
     * ==================================================
     * ADDRESS LABEL
     * ==================================================
     */
    const label =
      type === 'home'
        ? 'Home'
        : type === 'work'
        ? 'Work'
        : 'Other';

    /**
     * ==================================================
     * VALIDATION
     * ==================================================
     */
    const validate =
      () => {
        if (
          !addressLine.trim()
        ) {
          return 'Please enter your address.';
        }

        if (
          !city.trim()
        ) {
          return 'Please enter your city.';
        }

        return '';
      };

    /**
     * ==================================================
     * SAVE
     * ==================================================
     */
const handleSave =
  async () => {

    const validationError =
      validate();

    if (
      validationError
    ) {
      setError(
        validationError,
      );

      return;
    }

    setError('');
    setSubmitting(true);

    try {

      // ==================================================
      // EDIT EXISTING ADDRESS
      // ==================================================

      if (
        isEditing &&
        existingAddress
      ) {

        const updatedAddress = {
          ...existingAddress,

          type,

          label,

          addressLine:
            addressLine.trim(),

          city:
            city.trim(),

          postalCode:
            postalCode.trim(),

          isDefault,
        };

        dispatch(
          updateAddress(
            updatedAddress,
          ),
        );

        navigation.goBack();

        return;
      }

      // ==================================================
      // CREATE NEW ADDRESS IN RAILS
      // ==================================================

      const response =
        await createAddress({

          address: {

            label,

            street:
              addressLine.trim(),

            city:
              city.trim(),

            postal_code:
              postalCode.trim(),

            is_default:
              isDefault,
          },

        }).unwrap();

      // ==================================================
      // REAL RAILS ADDRESS
      // ==================================================

      const newRailsAddress =
        response.address;

      console.log(
        '[ADDRESS] Created Rails address:',
        JSON.stringify(
          newRailsAddress,
          null,
          2,
        ),
      );

      console.log(
        '[ADDRESS] REAL Rails ID:',
        newRailsAddress.id,
      );

      // ==================================================
      // MAP INTO MOBILE ADDRESS MODEL
      // ==================================================

      const newAddress = {
        id:
          String(
            newRailsAddress.id,
          ),

        railsId:
          newRailsAddress.id,

        type,

        label:
          newRailsAddress.label,

        addressLine:
          newRailsAddress.street,

        city:
          newRailsAddress.city,

        postalCode:
          newRailsAddress.postal_code,

        isDefault:
          newRailsAddress.is_default,
      };

      // ==================================================
      // SAVE REAL ADDRESS IN REDUX
      // ==================================================

      dispatch(
        addAddress(
          newAddress,
        ),
      );

      navigation.goBack();

    } catch (
      error: any
    ) {

      console.error(
        '[ADDRESS] Create address failed:',
        error,
      );

      const message =
        error?.data?.message ??
        error?.message ??
        'Unable to save address. Please try again.';

      setError(
        message,
      );

    } finally {

      setSubmitting(false);
    }
  };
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
                styles.headerTitle
              }
            >
              {isEditing
                ? 'Edit Address'
                : 'Add Address'}
            </Text>

            <View
              style={
                styles.placeholder
              }
            />
          </View>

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
                styles.sectionTitle
              }
            >
              Address Type
            </Text>

            <View
              style={
                styles.typeRow
              }
            >
              {(
                [
                  {
                    type: 'home',
                    label: 'Home',
                    icon: '🏠',
                  },
                  {
                    type: 'work',
                    label: 'Work',
                    icon: '💼',
                  },
                  {
                    type: 'other',
                    label: 'Other',
                    icon: '📍',
                  },
                ] as const
              ).map(
                item => {
                  const selected =
                    type ===
                    item.type;

                  return (
                    <TouchableOpacity
                      key={
                        item.type
                      }
                      activeOpacity={
                        0.8
                      }
                      onPress={() =>
                        setType(
                          item.type,
                        )
                      }
                      style={[
                        styles.typeButton,
                        selected &&
                          styles.selectedTypeButton,
                      ]}
                    >
                      <Text
                        style={
                          styles.typeIcon
                        }
                      >
                        {
                          item.icon
                        }
                      </Text>

                      <Text
                        style={[
                          styles.typeText,
                          selected &&
                            styles.selectedTypeText,
                        ]}
                      >
                        {
                          item.label
                        }
                      </Text>
                    </TouchableOpacity>
                  );
                },
              )}
            </View>

            <Text
              style={
                styles.sectionTitle
              }
            >
              Address Details
            </Text>

            <View
              style={
                styles.inputGroup
              }
            >
              <Text
                style={
                  styles.inputLabel
                }
              >
                Street Address
              </Text>

              <TextInput
                value={
                  addressLine
                }
                onChangeText={
                  text => {
                    setAddressLine(
                      text,
                    );
                    setError('');
                  }
                }
                placeholder="Enter street address"
                placeholderTextColor={
                  colors.textMuted
                }
                style={
                  styles.input
                }
                multiline
              />
            </View>

            <View
              style={
                styles.inputGroup
              }
            >
              <Text
                style={
                  styles.inputLabel
                }
              >
                City
              </Text>

              <TextInput
                value={
                  city
                }
                onChangeText={
                  text => {
                    setCity(text);
                    setError('');
                  }
                }
                placeholder="Enter city"
                placeholderTextColor={
                  colors.textMuted
                }
                style={
                  styles.input
                }
              />
            </View>

            <View
              style={
                styles.inputGroup
              }
            >
              <Text
                style={
                  styles.inputLabel
                }
              >
                Postal Code
              </Text>

              <TextInput
                value={
                  postalCode
                }
                onChangeText={
                  setPostalCode
                }
                placeholder="Enter postal code"
                placeholderTextColor={
                  colors.textMuted
                }
                keyboardType="number-pad"
                style={
                  styles.input
                }
              />
            </View>

            <View
              style={
                styles.defaultRow
              }
            >
              <View
                style={
                  styles.defaultContent
                }
              >
                <Text
                  style={
                    styles.defaultTitle
                  }
                >
                  Set as default
                </Text>

                <Text
                  style={
                    styles.defaultDescription
                  }
                >
                  Use this address automatically
                  for future bookings.
                </Text>
              </View>

              <Switch
                value={
                  isDefault
                }
                onValueChange={
                  setIsDefault
                }
                trackColor={{
                  false:
                    '#D5D5D5',
                  true:
                    colors.primary,
                }}
              />
            </View>

            {error ? (
              <Text
                style={
                  styles.error
                }
              >
                {error}
              </Text>
            ) : null}

            <TouchableOpacity
              activeOpacity={0.8}
              disabled={
                submitting
              }
              onPress={
                handleSave
              }
              style={[
                styles.saveButton,
                submitting &&
                  styles.disabledButton,
              ]}
            >
              <Text
                style={
                  styles.saveText
                }
              >
                {submitting
                  ? 'Saving...'
                  : isEditing
                  ? 'Update Address'
                  : 'Save Address'}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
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
      alignItems:
        'center',
      justifyContent:
        'center',
    },

    backIcon: {
      fontSize: 38,
      color:
        colors.text,
      lineHeight: 40,
    },

    headerTitle: {
      ...typography.bodyMedium,
      color:
        colors.text,
      fontWeight:
        '800',
    },

    placeholder: {
      width: 40,
    },

    content: {
      padding:
        spacing.lg,
      paddingBottom:
        spacing.xl * 2,
    },

    sectionTitle: {
      ...typography.bodyMedium,
      color:
        colors.text,
      fontWeight:
        '800',
      marginBottom:
        spacing.md,
      marginTop:
        spacing.sm,
    },

    typeRow: {
      flexDirection:
        'row',
      gap: spacing.sm,
      marginBottom:
        spacing.lg,
    },

    typeButton: {
      flex: 1,
      minHeight: 82,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 14,
      alignItems:
        'center',
      justifyContent:
        'center',
      backgroundColor:
        colors.surface,
    },

    selectedTypeButton: {
      borderColor:
        colors.primary,
      backgroundColor:
        '#EAF8FA',
    },

    typeIcon: {
      fontSize: 22,
      marginBottom: 5,
    },

    typeText: {
      ...typography.caption,
      color:
        colors.textSecondary,
      fontWeight:
        '700',
    },

    selectedTypeText: {
      color:
        colors.primary,
    },

    inputGroup: {
      marginBottom:
        spacing.md,
    },

    inputLabel: {
      ...typography.bodySmall,
      color:
        colors.text,
      fontWeight:
        '700',
      marginBottom:
        spacing.xs,
    },

    input: {
      minHeight: 52,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 12,
      paddingHorizontal:
        spacing.md,
      paddingVertical:
        spacing.sm,
      color:
        colors.text,
      backgroundColor:
        colors.surface,
      ...typography.bodySmall,
    },

    defaultRow: {
      flexDirection:
        'row',
      alignItems:
        'center',
      justifyContent:
        'space-between',
      paddingVertical:
        spacing.md,
      marginTop:
        spacing.sm,
    },

    defaultContent: {
      flex: 1,
      paddingRight:
        spacing.md,
    },

    defaultTitle: {
      ...typography.bodySmall,
      color:
        colors.text,
      fontWeight:
        '800',
    },

    defaultDescription: {
      ...typography.caption,
      color:
        colors.textSecondary,
      marginTop: 3,
      lineHeight: 18,
    },

    error: {
      ...typography.bodySmall,
      color:
        '#C62828',
      marginTop:
        spacing.sm,
    },

    saveButton: {
      minHeight: 54,
      borderRadius: 14,
      backgroundColor:
        colors.primary,
      alignItems:
        'center',
      justifyContent:
        'center',
      marginTop:
        spacing.lg,
    },

    disabledButton: {
      opacity: 0.6,
    },

    saveText: {
      ...typography.button,
      color:
        colors.white,
    },
  });

export default AddAddressScreen;