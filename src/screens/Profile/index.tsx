import React from 'react';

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
} from '@react-navigation/native';

import type {
  CompositeNavigationProp,
} from '@react-navigation/native';

import type {
  BottomTabNavigationProp,
} from '@react-navigation/bottom-tabs';

import type {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import {
  useAppSelector,
} from '../../store/hooks';

import {
  useAuth,
} from '../../store/useAuth';

import type {
  RootStackParamList,
  AppTabParamList,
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
  CompositeNavigationProp<
    BottomTabNavigationProp<
      AppTabParamList,
      'Profile'
    >,
    NativeStackNavigationProp<
      RootStackParamList
    >
  >;


const ProfileScreen = () => {

  const navigation =
    useNavigation<NavigationProp>();

  const {
    user,
    logout,
  } = useAuth();

  const addresses =
    useAppSelector(
      state =>
        state.addresses.addresses,
    );


  // ====================================================
  // USER DISPLAY
  // ====================================================

  const firstName =
    user?.firstName?.trim() ?? '';

  const lastName =
    user?.lastName?.trim() ?? '';

  const fullName =
    `${firstName} ${lastName}`.trim() ||
    'Customer';

  const email =
    user?.email?.trim() ||
    'No email available';

  const phone =
    user?.phoneNumber?.trim() ||
    'No phone number added';

  const initials =
    `${firstName.charAt(0)}${lastName.charAt(0)}`
      .trim()
      .toUpperCase() ||
    'U';


  // ====================================================
  // DEFAULT ADDRESS
  // ====================================================

  const defaultAddress =
    addresses.find(
      address =>
        address.isDefault,
    );


  // ====================================================
  // EDIT PROFILE
  // ====================================================

  const handleEditProfile =
    () => {

      navigation.navigate(
        'EditProfile',
      );

    };


  // ====================================================
  // ADDRESSES
  // ====================================================

  const handleAddresses =
    () => {

      navigation.navigate(
        'AddressList',
      );

    };


  // ====================================================
  // LOGOUT
  // ====================================================

  const handleLogout =
    () => {

      Alert.alert(
        'Logout',
        'Are you sure you want to logout?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },

          {
            text: 'Logout',
            style: 'destructive',

            onPress: () => {
              logout();
            },
          },
        ],
      );

    };


  // ====================================================
  // NO USER
  // ====================================================

  if (!user) {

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

          <View
            style={
              styles.emptyIcon
            }
          >

            <Text
              style={
                styles.emptyIconText
              }
            >
              👤
            </Text>

          </View>

          <Text
            style={
              styles.emptyTitle
            }
          >
            Profile unavailable
          </Text>

          <Text
            style={
              styles.emptyMessage
            }
          >
            We couldn't load your profile
            information.
          </Text>

        </View>

      </SafeAreaView>
    );

  }


  // ====================================================
  // MAIN UI
  // ====================================================

  return (
    <SafeAreaView
      style={
        styles.container
      }
    >

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={
          styles.content
        }
      >

        {/* ============================================ */}
        {/* HEADER */}
        {/* ============================================ */}

        <View
          style={
            styles.header
          }
        >

          <View>

            <Text
              style={
                styles.headerTitle
              }
            >
              My Profile
            </Text>

            <Text
              style={
                styles.headerSubtitle
              }
            >
              Manage your account
            </Text>

          </View>

        </View>


        {/* ============================================ */}
        {/* PROFILE CARD */}
        {/* ============================================ */}

        <View
          style={
            styles.profileCard
          }
        >

          <View
            style={
              styles.avatar
            }
          >

            <Text
              style={
                styles.avatarText
              }
            >
              {initials}
            </Text>

          </View>


          <View
            style={
              styles.profileInfo
            }
          >

            <Text
              style={
                styles.name
              }
              numberOfLines={1}
            >
              {fullName}
            </Text>

            <Text
              style={
                styles.email
              }
              numberOfLines={1}
            >
              {email}
            </Text>

            <Text
              style={
                styles.phone
              }
              numberOfLines={1}
            >
              {phone}
            </Text>

          </View>


          <TouchableOpacity
            activeOpacity={0.75}
            onPress={
              handleEditProfile
            }
            style={
              styles.editButton
            }
          >

            <Text
              style={
                styles.editButtonText
              }
            >
              Edit
            </Text>

          </TouchableOpacity>

        </View>


        {/* ============================================ */}
        {/* ACCOUNT */}
        {/* ============================================ */}

        <Text
          style={
            styles.sectionTitle
          }
        >
          Account
        </Text>


        <View
          style={
            styles.menuCard
          }
        >

          {/* EDIT PROFILE */}

          <ProfileMenuItem
            icon="👤"
            title="Edit Profile"
            subtitle="Update your personal information"
            onPress={
              handleEditProfile
            }
          />


          <View
            style={
              styles.separator
            }
          />


          {/* ADDRESSES */}

          <ProfileMenuItem
            icon="📍"
            title="My Addresses"
            subtitle={
              addresses.length === 0
                ? 'No saved addresses'
                : `${addresses.length} saved ${
                    addresses.length === 1
                      ? 'address'
                      : 'addresses'
                  }`
            }
            onPress={
              handleAddresses
            }
          />

        </View>


        {/* ============================================ */}
        {/* DEFAULT ADDRESS */}
        {/* ============================================ */}

        <Text
          style={
            styles.sectionTitle
          }
        >
          Default Address
        </Text>


        <TouchableOpacity
          activeOpacity={0.8}
          onPress={
            handleAddresses
          }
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
              📍
            </Text>

          </View>


          <View
            style={
              styles.addressContent
            }
          >

            {defaultAddress ? (

              <>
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
                      defaultAddress.label ||
                      'Default Address'
                    }
                  </Text>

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

                </View>


                <Text
                  style={
                    styles.addressLine
                  }
                  numberOfLines={2}
                >
                  {
                    defaultAddress.addressLine
                  }
                </Text>


                <Text
                  style={
                    styles.addressCity
                  }
                >
                  {
                    defaultAddress.city
                  }

                  {defaultAddress.postalCode
                    ? `, ${defaultAddress.postalCode}`
                    : ''}
                </Text>

              </>

            ) : (

              <>

                <Text
                  style={
                    styles.addressEmptyTitle
                  }
                >
                  No default address
                </Text>

                <Text
                  style={
                    styles.addressEmptyText
                  }
                >
                  Add an address for faster
                  service booking.
                </Text>

              </>

            )}

          </View>


          <Text
            style={
              styles.chevron
            }
          >
            ›
          </Text>

        </TouchableOpacity>


        {/* ============================================ */}
        {/* SECURITY / INFORMATION */}
        {/* ============================================ */}

        <Text
          style={
            styles.sectionTitle
          }
        >
          Account Information
        </Text>


        <View
          style={
            styles.infoCard
          }
        >

          <InfoRow
            label="Email"
            value={email}
          />

          <View
            style={
              styles.separator
            }
          />

          <InfoRow
            label="Phone"
            value={phone}
          />

        </View>


        {/* ============================================ */}
        {/* LOGOUT */}
        {/* ============================================ */}

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={
            handleLogout
          }
          style={
            styles.logoutButton
          }
        >

          <Text
            style={
              styles.logoutIcon
            }
          >
            ↪
          </Text>

          <Text
            style={
              styles.logoutText
            }
          >
            Logout
          </Text>

        </TouchableOpacity>


        <Text
          style={
            styles.versionText
          }
        >
          ServiceConnect
        </Text>

      </ScrollView>

    </SafeAreaView>
  );
};


// ======================================================
// MENU ITEM
// ======================================================

type ProfileMenuItemProps = {
  icon: string;
  title: string;
  subtitle: string;
  onPress: () => void;
};


const ProfileMenuItem = ({
  icon,
  title,
  subtitle,
  onPress,
}: ProfileMenuItemProps) => {

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={
        onPress
      }
      style={
        styles.menuItem
      }
    >

      <View
        style={
          styles.menuIconContainer
        }
      >

        <Text
          style={
            styles.menuIcon
          }
        >
          {icon}
        </Text>

      </View>


      <View
        style={
          styles.menuContent
        }
      >

        <Text
          style={
            styles.menuTitle
          }
        >
          {title}
        </Text>

        <Text
          style={
            styles.menuSubtitle
          }
          numberOfLines={1}
        >
          {subtitle}
        </Text>

      </View>


      <Text
        style={
          styles.chevron
        }
      >
        ›
      </Text>

    </TouchableOpacity>
  );
};


// ======================================================
// INFO ROW
// ======================================================

type InfoRowProps = {
  label: string;
  value: string;
};


const InfoRow = ({
  label,
  value,
}: InfoRowProps) => {

  return (
    <View
      style={
        styles.infoRow
      }
    >

      <Text
        style={
          styles.infoLabel
        }
      >
        {label}
      </Text>

      <Text
        style={
          styles.infoValue
        }
        numberOfLines={1}
      >
        {value}
      </Text>

    </View>
  );
};


// ======================================================
// STYLES
// ======================================================

const styles =
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor:
        colors.background,
    },

    content: {
      padding:
        spacing.lg,
      paddingBottom:
        spacing.xl * 2,
    },


    // -----------------------------------------------
    // HEADER
    // -----------------------------------------------

    header: {
      marginBottom:
        spacing.lg,
    },

    headerTitle: {
      ...typography.h2,
      color:
        colors.text,
      fontWeight:
        '800',
    },

    headerSubtitle: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      marginTop:
        spacing.xs,
    },


    // -----------------------------------------------
    // PROFILE
    // -----------------------------------------------

    profileCard: {
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 18,
      padding:
        spacing.md,
      flexDirection:
        'row',
      alignItems:
        'center',
      marginBottom:
        spacing.lg,
    },

    avatar: {
      width: 68,
      height: 68,
      borderRadius: 34,
      backgroundColor:
        '#E3F2FD',
      alignItems:
        'center',
      justifyContent:
        'center',
      marginRight:
        spacing.md,
    },

    avatarText: {
      fontSize: 24,
      fontWeight:
        '800',
      color:
        colors.primary,
    },

    profileInfo: {
      flex: 1,
      minWidth: 0,
    },

    name: {
      ...typography.h3,
      color:
        colors.text,
      fontWeight:
        '800',
    },

    email: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      marginTop:
        3,
    },

    phone: {
      ...typography.caption,
      color:
        colors.textMuted,
      marginTop:
        3,
    },

    editButton: {
      minWidth: 54,
      height: 38,
      paddingHorizontal:
        spacing.sm,
      borderRadius: 10,
      borderWidth: 1,
      borderColor:
        colors.primary,
      alignItems:
        'center',
      justifyContent:
        'center',
      marginLeft:
        spacing.sm,
    },

    editButtonText: {
      ...typography.caption,
      color:
        colors.primary,
      fontWeight:
        '800',
    },


    // -----------------------------------------------
    // SECTIONS
    // -----------------------------------------------

    sectionTitle: {
      ...typography.bodyMedium,
      color:
        colors.text,
      fontWeight:
        '800',
      marginBottom:
        spacing.sm,
      marginTop:
        spacing.sm,
    },


    // -----------------------------------------------
    // MENU
    // -----------------------------------------------

    menuCard: {
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 16,
      overflow:
        'hidden',
    },

    menuItem: {
      minHeight: 76,
      paddingHorizontal:
        spacing.md,
      paddingVertical:
        spacing.sm,
      flexDirection:
        'row',
      alignItems:
        'center',
    },

    menuIconContainer: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor:
        '#EEF7FF',
      alignItems:
        'center',
      justifyContent:
        'center',
      marginRight:
        spacing.md,
    },

    menuIcon: {
      fontSize: 21,
    },

    menuContent: {
      flex: 1,
      minWidth: 0,
    },

    menuTitle: {
      ...typography.bodySmall,
      color:
        colors.text,
      fontWeight:
        '800',
    },

    menuSubtitle: {
      ...typography.caption,
      color:
        colors.textSecondary,
      marginTop:
        3,
    },

    chevron: {
      fontSize: 28,
      lineHeight: 30,
      color:
        colors.textMuted,
      marginLeft:
        spacing.sm,
    },

    separator: {
      height: 1,
      backgroundColor:
        colors.border,
      marginLeft:
        68,
    },


    // -----------------------------------------------
    // ADDRESS
    // -----------------------------------------------

    addressCard: {
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 16,
      padding:
        spacing.md,
      flexDirection:
        'row',
      alignItems:
        'center',
    },

    addressIconContainer: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor:
        '#EAF8FA',
      alignItems:
        'center',
      justifyContent:
        'center',
      marginRight:
        spacing.md,
    },

    addressIcon: {
      fontSize: 21,
    },

    addressContent: {
      flex: 1,
      minWidth: 0,
    },

    addressTitleRow: {
      flexDirection:
        'row',
      alignItems:
        'center',
      flexWrap:
        'wrap',
    },

    addressLabel: {
      ...typography.bodySmall,
      color:
        colors.text,
      fontWeight:
        '800',
    },

    defaultBadge: {
      backgroundColor:
        '#E8F5E9',
      borderRadius: 8,
      paddingHorizontal:
        7,
      paddingVertical:
        3,
      marginLeft:
        spacing.xs,
    },

    defaultBadgeText: {
      ...typography.caption,
      color:
        '#2E7D32',
      fontWeight:
        '800',
      fontSize: 10,
    },

    addressLine: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      marginTop:
        5,
    },

    addressCity: {
      ...typography.caption,
      color:
        colors.textMuted,
      marginTop:
        2,
    },

    addressEmptyTitle: {
      ...typography.bodySmall,
      color:
        colors.text,
      fontWeight:
        '800',
    },

    addressEmptyText: {
      ...typography.caption,
      color:
        colors.textSecondary,
      marginTop:
        3,
    },


    // -----------------------------------------------
    // ACCOUNT INFO
    // -----------------------------------------------

    infoCard: {
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 16,
      paddingHorizontal:
        spacing.md,
    },

    infoRow: {
      minHeight: 58,
      flexDirection:
        'row',
      alignItems:
        'center',
      justifyContent:
        'space-between',
      gap: spacing.md,
    },

    infoLabel: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
    },

    infoValue: {
      ...typography.bodySmall,
      color:
        colors.text,
      fontWeight:
        '700',
      flex: 1,
      textAlign:
        'right',
    },


    // -----------------------------------------------
    // LOGOUT
    // -----------------------------------------------

    logoutButton: {
      minHeight: 54,
      borderRadius: 14,
      borderWidth: 1,
      borderColor:
        '#E53935',
      backgroundColor:
        colors.surface,
      alignItems:
        'center',
      justifyContent:
        'center',
      flexDirection:
        'row',
      marginTop:
        spacing.lg,
    },

    logoutIcon: {
      fontSize: 20,
      color:
        '#E53935',
      marginRight:
        spacing.sm,
    },

    logoutText: {
      ...typography.button,
      color:
        '#E53935',
    },


    // -----------------------------------------------
    // EMPTY
    // -----------------------------------------------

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
      width: 76,
      height: 76,
      borderRadius: 38,
      backgroundColor:
        '#EEF7FF',
      alignItems:
        'center',
      justifyContent:
        'center',
      marginBottom:
        spacing.md,
    },

    emptyIconText: {
      fontSize: 32,
    },

    emptyTitle: {
      ...typography.h3,
      color:
        colors.text,
    },

    emptyMessage: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      textAlign:
        'center',
      marginTop:
        spacing.sm,
    },


    // -----------------------------------------------
    // FOOTER
    // -----------------------------------------------

    versionText: {
      ...typography.caption,
      color:
        colors.textMuted,
      textAlign:
        'center',
      marginTop:
        spacing.xl,
    },

  });


export default ProfileScreen;