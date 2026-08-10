import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/Home';
import BookingScreen from '../screens/Booking';
import NotificationsScreen from '../screens/Notifications';
import ProfileScreen from '../screens/Profile';
import ProviderScreen from '../screens/Provider';

export type AppTabParamList = {
  Home: undefined;
  Search: undefined;
  Bookings: undefined;
  Notifications: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<AppTabParamList>();

const AppNavigator = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={ProviderScreen} />
      <Tab.Screen name="Bookings" component={BookingScreen} />
      <Tab.Screen
        name="Notifications"
        component={NotificationsScreen}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default AppNavigator;