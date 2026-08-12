import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from './style';
import { useAppDispatch } from '../../store/hooks';
import { setCredentials } from '../../store/authSlice';
import {useNavigation} from '@react-navigation/native';
import { colors } from '../../themes/colors';
import { authRepository } from '../../services/authRepositories';
import { tokenStorage } from '../../services/token';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type{AuthStackParamsList} from '../../navigation/AuthNavigator';
type NavigationProp =
  NativeStackNavigationProp<AuthStackParamsList>;
const LoginScreen = () => {
  const dispatch = useAppDispatch();
  
  const navigation = useNavigation<NavigationProp>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');

    if (!email.trim()) {
      setError('Email is required.');
      return;
    }

    if (!password) {
      setError('Password is required.');
      return;
    }

    try {
      setLoading(true);

      const response = await authRepository.login({
        email: email.trim(),
        password,
      });

      await tokenStorage.saveTokens(
        response.tokens.accessToken,
        response.tokens.refreshToken,
      );

      dispatch(
        setCredentials({
          user: response.user,
          accessToken: response.tokens.accessToken,
        }),
      );
    } catch (e) {
      setError(
        'Unable to sign in. Please check your credentials.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={
          Platform.OS === 'ios' ? 'padding' : undefined
        }
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.title}>
              Welcome back
            </Text>

            <Text style={styles.subtitle}>
              Sign in to continue using ServiceConnect.
            </Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Email</Text>

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              placeholderTextColor={colors.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
            />

            <Text style={styles.label}>Password</Text>

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor={colors.textMuted}
              secureTextEntry
              style={styles.input}
            />
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('ForgotPassword')
              }
            >
              <Text style={styles.forgotPassword}>
                Forgot password?
              </Text>
            </TouchableOpacity>

            {error ? (
              <Text style={styles.error}>
                {error}
              </Text>
            ) : null}

            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator
                  color={colors.white}
                />
              ) : (
                <Text style={styles.buttonText}>
                  Sign In
                </Text>

              )
              }
            </TouchableOpacity>
            <TouchableOpacity
  style={styles.registerLink}
  onPress={() => navigation.navigate('Register')}
>
  <Text style={styles.registerText}>
    Don't have an account?{' '}
    <Text style={styles.registerHighlight}>
      Create account
    </Text>
  </Text>
</TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;