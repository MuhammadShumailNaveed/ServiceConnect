import React from 'react';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/Home';
import BookingScreen from '../screens/Booking';
import NotificationsScreen from '../screens/Notifications';
import ProfileScreen from '../screens/Profile';
import ProviderSearchScreen from '../screens/ProviderSearch';
import ProviderDetailsScreen from '../screens/ProviderDetails';
import ReviewBookingScreen from '../screens/ReviewBooking';
import SelectServiceScreen from '../screens/SelectService';
import SelectDateTimeScreen from '../screens/SelectDateTime';
import ServiceLocationScreen from '../screens/ServiceLocation';
import ProblemDetailsScreen from '../screens/ProblemDetails';
import MessagesScreen from '../screens/Messages';
import BookingSummaryScreen from '../screens/BookingSummary';
import BookingSuccessScreen from '../screens/BookingSuccess';
import BookingDetailsScreen from '../screens/BookingDetails';

import AddressListScreen from '../screens/AddressList';
import AddAddressScreen from '../screens/AddAddress';

import type {
  AppTabParamList,
  AppStackParamList,
} from './types';

/*
 * Re-export these types for older files that still import
 * AppStackParamList from AppNavigator.
 */
export type {
  AppTabParamList,
  AppStackParamList,
} from './types';

const Tab =
  createBottomTabNavigator<AppTabParamList>();

const Stack =
  createNativeStackNavigator<AppStackParamList>();

/**
 * Main bottom tab navigator.
 */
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
        component={
          ProviderSearchScreen
        }
      />

      <Tab.Screen
        name="Bookings"
        component={BookingScreen}
      />

      <Tab.Screen
        name="Notifications"
        component={
          NotificationsScreen
        }
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
};

/**
 * Authenticated application stack.
 */
const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
      />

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

      {/* Booking flow */}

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
  name="Messages"
  component={MessagesScreen}
/>

      {/* Address flow */}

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
      <Stack.Screen
  name="ReviewBooking"
  component={ReviewBookingScreen}
/>
  <Stack.Screen
  name="Notifications"
  component={NotificationsScreen}
/>
    </Stack.Navigator>
  );

};

export default AppNavigator;