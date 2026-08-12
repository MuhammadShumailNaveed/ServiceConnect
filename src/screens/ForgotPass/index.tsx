import React, { useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { colors } from '../../themes/colors';
import { spacing } from '../../themes/spacing';
import { typography } from '../../themes/typography';
import { styles } from './style';
import { authRepository } from '../../services/authRepositories';

const ForgotPasswordScreen = ({
  navigation,
}: any) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    setError('');
    setSuccess(false);

    if (!email.trim()) {
      setError('Email is required.');
      return;
    }

    try {
      setLoading(true);

      // Mock API for now.
      // Real Rails endpoint will replace this later.
      await authRepository.forgotPassword?.(
        email.trim(),
      );

      setSuccess(true);
    } catch {
      setError(
        'Unable to process your request. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>
          Forgot password?
        </Text>

        <Text style={styles.subtitle}>
          Enter your email and we'll send you instructions
          to reset your password.
        </Text>

        <Text style={styles.label}>Email</Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="john@example.com"
          placeholderTextColor={colors.textMuted}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : null}

        {success ? (
          <Text style={styles.success}>
            If an account exists for this email, reset
            instructions have been sent.
          </Text>
        ) : null}

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator
              color={colors.white}
            />
          ) : (
            <Text style={styles.buttonText}>
              Send Reset Link
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.backText}>
            Back to Login
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;