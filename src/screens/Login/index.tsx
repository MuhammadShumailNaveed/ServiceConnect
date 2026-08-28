import React, {useState} from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';

import {styles} from './style';

import type {AuthStackParamsList} from '../../navigation/AuthNavigator';
import {useAuth} from '../../store/useAuth';
import {colors} from '../../themes/colors';
import {loginSchema} from '../../validation/authSchema';

type NavigationProp =
  NativeStackNavigationProp<AuthStackParamsList>;

const LoginScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  const {login} = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');

    const result = loginSchema.safeParse({
      email,
      password,
    });

    if (!result.success) {
      setError(
        result.error.issues[0]?.message ??
          'Please check your details.',
      );
      return;
    }

    try {
      setLoading(true);

      await login(
        result.data.email,
        result.data.password,
      );
    } catch {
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
        }>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">
          
          <View style={styles.header}>
            <Text style={styles.title}>
              Welcome back
            </Text>

            <Text style={styles.subtitle}>
              Sign in to continue using ServiceConnect.
            </Text>
          </View>

          <View style={styles.form}>
            
            {/* Email */}
            <Text style={styles.label}>
              Email
            </Text>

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

            {/* Password */}
            <Text style={styles.label}>
              Password
            </Text>

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor={colors.textMuted}
              secureTextEntry
              style={styles.input}
            />

            {/* Forgot Password */}
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('ForgotPassword')
              }>
              <Text style={styles.forgotPassword}>
                Forgot password?
              </Text>
            </TouchableOpacity>

            {/* Error */}
            {error ? (
              <Text style={styles.error}>
                {error}
              </Text>
            ) : null}

            {/* Login Button */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              disabled={loading}>
              
              {loading ? (
                <ActivityIndicator
                  color={colors.white}
                />
              ) : (
                <Text style={styles.buttonText}>
                  Sign In
                </Text>
              )}
            </TouchableOpacity>

            {/* Register */}
            <TouchableOpacity
              style={styles.registerLink}
              onPress={() =>
                navigation.navigate('Register')
              }>
              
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