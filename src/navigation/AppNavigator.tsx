import React from 'react';

import {
  StatusBar,
  Text,
  View,
} from 'react-native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

// ======================================================
// TAB SCREENS
// ======================================================

import HomeScreen from '../screens/Home';
import BookingScreen from '../screens/Booking';
import NotificationsScreen from '../screens/Notifications';
import ProfileScreen from '../screens/Profile';

// ======================================================
// PROVIDER SCREENS
// ======================================================

import ProviderSearchScreen from '../screens/ProviderSearch';
import ProviderDetailsScreen from '../screens/ProviderDetails';

// ======================================================
// BOOKING SCREENS
// ======================================================

import SelectServiceScreen from '../screens/SelectService';
import SelectDateTimeScreen from '../screens/SelectDateTime';
import ServiceLocationScreen from '../screens/ServiceLocation';
import ProblemDetailsScreen from '../screens/ProblemDetails';
import BookingSummaryScreen from '../screens/BookingSummary';
import BookingSuccessScreen from '../screens/BookingSuccess';
import BookingDetailsScreen from '../screens/BookingDetails';
import ReviewBookingScreen from '../screens/ReviewBooking';

// ======================================================
// MESSAGE
// ======================================================

import MessagesScreen from '../screens/Messages';

// ======================================================
// ADDRESS
// ======================================================

import AddressListScreen from '../screens/AddressList';
import AddAddressScreen from '../screens/AddAddress';

// ======================================================
// PROFILE
// ======================================================

import EditProfileScreen from '../screens/EditProfile';

// ======================================================
// TYPES
// ======================================================

import type {
  AppTabParamList,
  AppStackParamList,
} from './types';

export type {
  AppTabParamList,
  AppStackParamList,
} from './types';

// ======================================================
// THEME
// ======================================================

import {
  colors,
} from '../themes/colors';

// ======================================================
// NAVIGATORS
// ======================================================

const Tab =
  createBottomTabNavigator<AppTabParamList>();

const Stack =
  createNativeStackNavigator<AppStackParamList>();

// ======================================================
// TAB ICON
// ======================================================
//
// We intentionally use Text glyphs here instead of
// react-native-vector-icons.
//
// This guarantees that the icons render even if the
// vector-icons font asset has not been bundled correctly.
// ======================================================

const TabIcon = ({
  icon,
  focused,
}: {
  icon: string;
  focused: boolean;
}) => {
  return (
    <View
      style={{
        width: 28,
        height: 28,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text
        style={{
          fontSize: 22,
          lineHeight: 26,
          color: focused
            ? colors.primary
            : colors.textSecondary,
          fontWeight: focused
            ? '700'
            : '400',
          includeFontPadding: false,
        }}
      >
        {icon}
      </Text>
    </View>
  );
};

// ======================================================
// MAIN TABS
// ======================================================

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor:
          colors.primary,

        tabBarInactiveTintColor:
          colors.textSecondary,

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginBottom: 4,
        },

        tabBarStyle: {
          height: 68,
          paddingTop: 6,
          paddingBottom: 7,
          backgroundColor:
            colors.white,

          borderTopWidth: 1,
          borderTopColor:
            colors.border,

          elevation: 8,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({
            focused,
          }) => (
            <TabIcon
              icon="⌂"
              focused={focused}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Search"
        component={ProviderSearchScreen}
        options={{
          tabBarLabel: 'Search',
          tabBarIcon: ({
            focused,
          }) => (
            <TabIcon
              icon="⌕"
              focused={focused}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Bookings"
        component={BookingScreen}
        options={{
          tabBarLabel: 'Bookings',
          tabBarIcon: ({
            focused,
          }) => (
            <TabIcon
              icon="▤"
              focused={focused}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{
          tabBarLabel: 'Notifications',
          tabBarIcon: ({
            focused,
          }) => (
            <TabIcon
              icon="♢"
              focused={focused}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({
            focused,
          }) => (
            <TabIcon
              icon="♙"
              focused={focused}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// ======================================================
// APP NAVIGATOR
// ======================================================

const AppNavigator = () => {
  return (
    <SafeAreaView
      edges={['top']}
      style={{
        flex: 1,
        backgroundColor:
          colors.background,
      }}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={
          colors.background
        }
        translucent={false}
      />

      <Stack.Navigator
        initialRouteName="MainTabs"
        screenOptions={{
          headerShown: false,

          contentStyle: {
            backgroundColor:
              colors.background,
          },

          animation: 'slide_from_right',
        }}
      >
        {/* MAIN TABS */}

        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
        />

        {/* PROVIDERS */}

        <Stack.Screen
          name="ProviderSearch"
          component={
            ProviderSearchScreen
          }
        />

        <Stack.Screen
          name="ProviderDetails"
          component={
            ProviderDetailsScreen
          }
        />

        {/* BOOKING FLOW */}

        <Stack.Screen
          name="SelectService"
          component={
            SelectServiceScreen
          }
        />

        <Stack.Screen
          name="SelectDateTime"
          component={
            SelectDateTimeScreen
          }
        />

        <Stack.Screen
          name="ServiceLocation"
          component={
            ServiceLocationScreen
          }
        />

        <Stack.Screen
          name="ProblemDetails"
          component={
            ProblemDetailsScreen
          }
        />

        <Stack.Screen
          name="BookingSummary"
          component={
            BookingSummaryScreen
          }
        />

        <Stack.Screen
          name="BookingSuccess"
          component={
            BookingSuccessScreen
          }
        />

        <Stack.Screen
          name="BookingDetails"
          component={
            BookingDetailsScreen
          }
        />

        <Stack.Screen
          name="ReviewBooking"
          component={
            ReviewBookingScreen
          }
        />

        {/* MESSAGES */}

        <Stack.Screen
          name="Messages"
          component={
            MessagesScreen
          }
        />

        {/* ADDRESSES */}

        <Stack.Screen
          name="AddressList"
          component={
            AddressListScreen
          }
        />

        <Stack.Screen
          name="AddAddress"
          component={
            AddAddressScreen
          }
        />

        {/* PROFILE */}

        <Stack.Screen
          name="EditProfile"
          component={
            EditProfileScreen
          }
        />
      </Stack.Navigator>
    </SafeAreaView>
  );
};

export default AppNavigator;