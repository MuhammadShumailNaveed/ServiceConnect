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

import { colors } from '../../themes/colors';

import { styles } from './style';

import {
  authRepository,
} from '../../services/authRepositories';


const ForgotPasswordScreen = ({
  navigation,
}: any) => {

  const [
    email,
    setEmail,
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


  const handleSubmit =
    async () => {

      setError('');
      setSuccess(false);


      // ---------------------------------------------
      // VALIDATION
      // ---------------------------------------------

      const trimmedEmail =
        email.trim();


      if (!trimmedEmail) {

        setError(
          'Email is required.',
        );

        return;
      }


      // ---------------------------------------------
      // SEND REQUEST
      // ---------------------------------------------

      try {

        setLoading(true);


        const response =
          await authRepository
            .forgotPassword(
              trimmedEmail,
            );


        // -------------------------------------------
        // BACKEND RETURNS:
        //
        // {
        //   message: "...",
        //   reset_token: "..."
        // }
        // -------------------------------------------

        if (
          !response?.reset_token
        ) {

          setError(
            'Reset token was not returned by the server.',
          );

          return;
        }


        // -------------------------------------------
        // NAVIGATE TO RESET PASSWORD
        // -------------------------------------------

        navigation.navigate(
          'ResetPassword',
          {
            resetToken:
              response.reset_token,
          },
        );

      } catch (
        requestError: any
      ) {

        console.log(
          'FORGOT PASSWORD ERROR',
          requestError,
        );

        console.log(
          'FORGOT PASSWORD STATUS',
          requestError?.response?.status,
        );

        console.log(
          'FORGOT PASSWORD DATA',
          requestError?.response?.data,
        );


        setError(
          requestError?.response?.data?.error ??
          'Unable to process your request. Please try again.',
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
          Forgot password?
        </Text>


        <Text
          style={
            styles.subtitle
          }
        >
          Enter your email and we'll send you instructions
          to reset your password.
        </Text>


        <Text
          style={
            styles.label
          }
        >
          Email
        </Text>


        <TextInput
          value={
            email
          }
          onChangeText={
            value => {
              setEmail(value);

              if (error) {
                setError('');
              }
            }
          }
          placeholder="john@example.com"
          placeholderTextColor={
            colors.textMuted
          }
          keyboardType="email-address"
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
            If an account exists for this email,
            reset instructions have been sent.
          </Text>
        ) : null}


        <TouchableOpacity
          style={[
            styles.button,
            loading &&
              styles.buttonDisabled,
          ]}
          onPress={
            handleSubmit
          }
          disabled={
            loading
          }
          activeOpacity={
            0.8
          }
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
              Send Reset Link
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
          disabled={
            loading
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


export default ForgotPasswordScreen;