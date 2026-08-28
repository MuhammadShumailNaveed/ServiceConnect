import React, {
  useState,
} from 'react';

import {
  ActivityIndicator,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  colors,
} from '../../themes/colors';

import {
  styles,
} from './style';

import {
  authRepository,
} from '../../services/authRepositories';

interface Props {
  navigation: any;
  route: {
    params: {
      token: string;
    };
  };
}

const ResetPasswordScreen = ({
  navigation,
  route,
}: Props) => {

  const token =
    route?.params?.token;

  const [
    password,
    setPassword,
  ] = useState('');

  const [
    passwordConfirmation,
    setPasswordConfirmation,
  ] = useState('');

  const [
    loading,
    setLoading,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState('');

  const [
    success,
    setSuccess,
  ] = useState(false);
const handleReset = async () => {
  setError('');
  setSuccess(false);

  if (!token) {
    setError(
      'Invalid or missing reset token.',
    );
    return;
  }

  if (!password) {
    setError(
      'Please enter your new password.',
    );
    return;
  }

  if (password !== passwordConfirmation) {
    setError(
      'Passwords do not match.',
    );
    return;
  }

  try {
    setLoading(true);

    console.log(
      'RESET PASSWORD REQUEST',
      {
        token,
        password,
        password_confirmation:
          passwordConfirmation,
      },
    );

    const response =
      await authRepository.resetPassword(
        token,
        password,
        passwordConfirmation,
      );

    console.log(
      'RESET PASSWORD RESPONSE',
      response,
    );

    if (response?.message) {
      setSuccess(true);

      setTimeout(() => {
        navigation.navigate(
          'Login',
        );
      }, 1200);
    } else {
      setError(
        'Unable to reset your password. Please try again.',
      );
    }
  } catch (error: any) {
    console.log(
      'RESET PASSWORD ERROR',
      error,
    );

    console.log(
      'RESET PASSWORD STATUS',
      error?.response?.status,
    );

    console.log(
      'RESET PASSWORD DATA',
      error?.response?.data,
    );

    const backendData =
      error?.response?.data;

    const backendMessage =
      backendData?.message ||
      backendData?.error ||
      (
        Array.isArray(backendData?.errors)
          ? backendData.errors.join(', ')
          : backendData?.errors
      );

    setError(
      backendMessage ||
      'Unable to reset your password. Please try again.',
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <SafeAreaView
      style={
        styles.container
      }
    >

      <View
        style={
          styles.content
        }
      >

        <Text
          style={
            styles.title
          }
        >
          Reset password
        </Text>

        <Text
          style={
            styles.subtitle
          }
        >
          Enter your new password below.
        </Text>

        <Text
          style={
            styles.label
          }
        >
          New Password
        </Text>

        <TextInput
          value={
            password
          }
          onChangeText={
            text => {
              setPassword(text);
              setError('');
              setSuccess(false);
            }
          }
          placeholder="Enter new password"
          placeholderTextColor={
            colors.textMuted
          }
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          style={
            styles.input
          }
        />

        <Text
          style={
            styles.confirmLabel
          }
        >
          Confirm Password
        </Text>

        <TextInput
          value={
            passwordConfirmation
          }
          onChangeText={
            text => {
              setPasswordConfirmation(
                text,
              );
              setError('');
              setSuccess(false);
            }
          }
          placeholder="Confirm new password"
          placeholderTextColor={
            colors.textMuted
          }
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          style={
            styles.input
          }
        />

        {error ? (
          <Text
            style={
              styles.error
            }
          >
            {error}
          </Text>
        ) : null}

        {success ? (
          <Text
            style={
              styles.success
            }
          >
            Password reset successfully.
          </Text>
        ) : null}

        <TouchableOpacity
          style={
            styles.button
          }
          onPress={
            handleReset
          }
          disabled={
            loading
          }
          activeOpacity={0.8}
        >

          {loading ? (

            <ActivityIndicator
              color={
                colors.white
              }
            />

          ) : (

            <Text
              style={
                styles.buttonText
              }
            >
              Reset Password
            </Text>

          )}

        </TouchableOpacity>

        <TouchableOpacity
          style={
            styles.backButton
          }
          onPress={() =>
            navigation.navigate(
              'Login',
            )
          }
        >

          <Text
            style={
              styles.backText
            }
          >
            Back to Login
          </Text>

        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
};

export default ResetPasswordScreen;