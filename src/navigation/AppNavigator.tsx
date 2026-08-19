import React from 'react';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

// ======================================================
// TAB SCREENS
// ======================================================

import HomeScreen from '../screens/Home';
import BookingScreen from '../screens/Booking';
import NotificationsScreen from '../screens/Notifications';
import ProfileScreen from '../screens/Profile';
import ProviderScreen from '../screens/Provider';

// ======================================================
// APP STACK SCREENS
// ======================================================

import ProviderSearchScreen from '../screens/ProviderSearch';
import ProviderDetailsScreen from '../screens/ProviderDetails';

import SelectServiceScreen from '../screens/SelectService';
import SelectDateTimeScreen from '../screens/SelectDateTime';
import ServiceLocationScreen from '../screens/ServiceLocation';
import BookingSummaryScreen from '../screens/BookingSummary';
import BookingSuccessScreen from '../screens/BookingSuccess';

// ======================================================
// TAB PARAM LIST
// ======================================================

export type AppTabParamList = {
  Home: undefined;
  Search: undefined;
  Bookings: undefined;
  Notifications: undefined;
  Profile: undefined;
};

// ======================================================
// APP STACK PARAM LIST
// ======================================================

export type AppStackParamList = {
  MainTabs: undefined;

  ProviderSearch: undefined;

  ProviderDetails: {
    providerId: string;
  };

  SelectService: {
    providerId: string;
    providerName?: string;
    serviceId?: string;
  };

  SelectDateTime: undefined;

  ServiceLocation: undefined;

  BookingSummary: undefined;

  BookingSuccess: undefined;
};

// ======================================================
// NAVIGATORS
// ======================================================

const Tab =
  createBottomTabNavigator<AppTabParamList>();

const Stack =
  createNativeStackNavigator<AppStackParamList>();

// ======================================================
// MAIN TABS
// ======================================================

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Search"
        component={ProviderScreen}
      />

      <Tab.Screen
        name="Bookings"
        component={BookingScreen}
      />

      <Tab.Screen
        name="Notifications"
        component={NotificationsScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
};

// ======================================================
// APP NAVIGATOR
// ======================================================

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        headerShown: false,
      }}
    >

      {/* ================================
          MAIN APPLICATION
         ================================ */}

      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
      />

      {/* ================================
          PROVIDER FLOW
         ================================ */}

      <Stack.Screen
        name="ProviderSearch"
        component={ProviderSearchScreen}
      />

      <Stack.Screen
        name="ProviderDetails"
        component={ProviderDetailsScreen}
      />

      {/* ================================
          BOOKING FLOW
         ================================ */}

      <Stack.Screen
        name="SelectService"
        component={SelectServiceScreen}
      />

      <Stack.Screen
        name="SelectDateTime"
        component={SelectDateTimeScreen}
      />

      <Stack.Screen
        name="ServiceLocation"
        component={ServiceLocationScreen}
      />

      <Stack.Screen
        name="BookingSummary"
        component={BookingSummaryScreen}
      />

      <Stack.Screen
        name="BookingSuccess"
        component={BookingSuccessScreen}
      />

    </Stack.Navigator>
  );
};

export default AppNavigator;