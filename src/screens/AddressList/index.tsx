import React from 'react';
import {
  useEffect,
} from 'react';
import {
  useGetAddressesQuery,
} from '../../api/endpoints/addressApi';

import {
  setAddresses,
} from '../../store/addressSlice';
import {
  Alert,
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

import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import AddressCard from '../../components/AddressCard';

import {
  deleteAddress,
  selectAddress,
} from '../../store/addressSlice';

import {
  RootState,
} from '../../store/store';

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

type Props =
  NativeStackScreenProps<
    RootStackParamList,
    'AddressList'
  >;

type Navigation =
  NativeStackNavigationProp<
    RootStackParamList
  >;

const AddressListScreen =
  () => {
    const navigation =
      useNavigation<Navigation>();
    
    const route =
      useRoute<Props['route']>();

    const {
  data: apiAddresses,
  isLoading,
  isError,
  refetch,
} =
  useGetAddressesQuery();

const dispatch =
  useDispatch();
  useEffect(() => {

  if (
    apiAddresses
  ) {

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

    const returnTo =
      route.params?.returnTo;

    /**
     * ==================================================
     * SELECT ADDRESS
     * ==================================================
     */
    const handleSelect =
      (id: string) => {
        /**
         * Find selected address for debugging.
         */
        const selectedAddress =
          addresses.find(
            address =>
              address.id === id,
          );

        console.log(
          '[ADDRESS] Selected address:',
          JSON.stringify(
            selectedAddress,
            null,
            2,
          ),
        );

        dispatch(
          selectAddress(id),
        );

        if (
          returnTo ===
          'ServiceLocation'
        ) {
          navigation.goBack();
        }
      };

    /**
     * ==================================================
     * DELETE ADDRESS
     * ==================================================
     */
    const handleDelete =
      (id: string) => {
        Alert.alert(
          'Delete Address',
          'Are you sure you want to delete this address?',
          [
            {
              text: 'Cancel',
              style: 'cancel',
            },

            {
              text: 'Delete',
              style: 'destructive',

              onPress: () =>
                dispatch(
                  deleteAddress(id),
                ),
            },
          ],
        );
      };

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
            My Addresses
          </Text>

          <View
            style={
              styles.placeholder
            }
          />
        </View>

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
              styles.subtitle
            }
          >
            Select where you want the
            service to be provided.
          </Text>

          {addresses.length ===
          0 ? (
            <View
              style={
                styles.empty
              }
            >
              <Text
                style={
                  styles.emptyIcon
                }
              >
                📍
              </Text>

              <Text
                style={
                  styles.emptyTitle
                }
              >
                No saved addresses
              </Text>

              <Text
                style={
                  styles.emptyText
                }
              >
                Add an address to make
                booking services faster.
              </Text>
            </View>
          ) : (
            addresses.map(
              address => (
                <AddressCard
                  key={
                    address.id
                  }
                  address={
                    address
                  }
                  selected={
                    selectedAddressId ===
                    address.id
                  }
                  onPress={() =>
                    handleSelect(
                      address.id,
                    )
                  }
                  onDelete={() =>
                    handleDelete(
                      address.id,
                    )
                  }
                  onEdit={() =>
                    navigation.navigate(
                      'AddAddress',
                      {
                        addressId:
                          address.id,
                      },
                    )
                  }
                />
              ),
            )
          )}

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate(
                'AddAddress',
              )
            }
            style={
              styles.addButton
            }
          >
            <Text
              style={
                styles.plus
              }
            >
              +
            </Text>

            <Text
              style={
                styles.addButtonText
              }
            >
              Add New Address
            </Text>
          </TouchableOpacity>
        </ScrollView>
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

    subtitle: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      marginBottom:
        spacing.lg,
      lineHeight: 20,
    },

    addButton: {
      minHeight: 52,
      borderRadius: 14,
      borderWidth: 1.5,
      borderColor:
        colors.primary,
      borderStyle:
        'dashed',
      flexDirection:
        'row',
      alignItems:
        'center',
      justifyContent:
        'center',
      marginTop:
        spacing.sm,
    },

    plus: {
      fontSize: 24,
      color:
        colors.primary,
      marginRight:
        spacing.sm,
      lineHeight: 26,
    },

    addButtonText: {
      ...typography.button,
      color:
        colors.primary,
    },

    empty: {
      alignItems:
        'center',
      justifyContent:
        'center',
      paddingVertical:
        spacing.xl * 2,
    },

    emptyIcon: {
      fontSize: 48,
    },

    emptyTitle: {
      ...typography.h3,
      color:
        colors.text,
      marginTop:
        spacing.md,
    },

    emptyText: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      textAlign:
        'center',
      marginTop:
        spacing.sm,
      maxWidth: 280,
      lineHeight: 20,
    },
  });

export default AddressListScreen;