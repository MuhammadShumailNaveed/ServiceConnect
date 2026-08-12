import React from "react";
import LoginScreen from "../screens/Login";
import ForgotScreen from "../screens/ForgotPass";
import RegisterScreen from "../screens/Register";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
export type AuthStackParamsList={
    Login:undefined,
    Register:undefined,
    ForgotPassword:undefined,
    ResetPassword:undefined
}
const Stack=createNativeStackNavigator<AuthStackParamsList>()
const AuthNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotScreen}
      />
    </Stack.Navigator>
  );
};

export default AuthNavigator;