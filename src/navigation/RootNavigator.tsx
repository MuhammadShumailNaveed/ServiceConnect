import React from 'react';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import HomeScreen from '../screens/Home';

import ProviderSearchScreen from '../screens/ProviderSearchScreen';

import ProviderDetailsScreen from '../screens/ProviderDetailsScreen';

const Stack =
  createNativeStackNavigator();

const RootStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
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
    </Stack.Navigator>
  );
};

export default RootStack;