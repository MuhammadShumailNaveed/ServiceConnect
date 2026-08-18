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
import ProviderScreen from '../screens/Provider';

// Make sure this file exists.
// If your ProviderDetails screen is in a different folder,
// change ONLY this import path.
import ProviderDetailsScreen from '../screens/ProviderDetailsScreen';


// ======================================================
// BOTTOM TAB PARAMS
// ======================================================

export type AppTabParamList = {
  Home: undefined;

  Search: undefined;

  Bookings: undefined;

  Notifications: undefined;

  Profile: undefined;
};


// ======================================================
// APP STACK PARAMS
// ======================================================

export type AppStackParamList = {
  MainTabs: undefined;

  ProviderDetails: {
    providerId: string;
  };
};


// ======================================================
// NAVIGATORS
// ======================================================

const Tab =
  createBottomTabNavigator<AppTabParamList>();

const Stack =
  createNativeStackNavigator<AppStackParamList>();


// ======================================================
// BOTTOM TABS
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
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
      />

      <Stack.Screen
        name="ProviderDetails"
        component={ProviderDetailsScreen}
      />
    </Stack.Navigator>
  );
};


export default AppNavigator;