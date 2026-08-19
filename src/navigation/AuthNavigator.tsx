import React from 'react';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import LoginScreen from '../screens/Login';
import ForgotScreen from '../screens/ForgotPass';
import RegisterScreen from '../screens/Register';

// ======================================================
// AUTH STACK PARAM LIST
// ======================================================

export type AuthStackParamsList = {
  Login: undefined;

  Register: undefined;

  ForgotPassword: undefined;
};

// ======================================================
// NAVIGATOR
// ======================================================

const Stack =
  createNativeStackNavigator<AuthStackParamsList>();

// ======================================================
// AUTH NAVIGATOR
// ======================================================

const AuthNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      <Stack.Screen
        name="Register"
        component={RegisterScreen}
      />

      <Stack.Screen
        name="ForgotPassword"
        component={ForgotScreen}
      />
    </Stack.Navigator>
  );
};

export default AuthNavigator;