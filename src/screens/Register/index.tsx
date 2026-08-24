import React, { useState } from 'react';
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

import { styles } from './style';
import { colors } from '../../themes/colors';

import { registerSchema } from '../../validation/registerSchema';
import { authRepository } from '../../services/authRepositories';

const RegisterScreen = ({ navigation }: any) => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
    passwordConfirmation: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const updateField = (
    field: keyof typeof form,
    value: string,
  ) => {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));

    // Clear previous API error when user starts editing again.
    if (error) {
      setError('');
    }
  };

  const getBackendError = (
    caughtError: unknown,
  ): string => {
    const axiosError = caughtError as {
      response?: {
        data?: unknown;
      };
    };

    const data = axiosError?.response?.data;

    if (!data) {
      return 'Unable to create your account. Please try again.';
    }

    if (typeof data === 'string') {
      return data;
    }

    if (
      typeof data === 'object' &&
      data !== null
    ) {
      const backendData =
        data as Record<string, unknown>;

      // Rails commonly returns a single error message.
      if (
        typeof backendData.error === 'string'
      ) {
        return backendData.error;
      }

      if (
        typeof backendData.message === 'string'
      ) {
        return backendData.message;
      }

      // Rails validation errors can sometimes be returned
      // as an object containing field-specific messages.
      if (
        backendData.errors &&
        typeof backendData.errors === 'object'
      ) {
        const errors =
          backendData.errors as Record<
            string,
            unknown
          >;

        const messages: string[] = [];

        Object.values(errors).forEach(
          value => {
            if (Array.isArray(value)) {
              value.forEach(message => {
                if (
                  typeof message === 'string'
                ) {
                  messages.push(message);
                }
              });
            } else if (
              typeof value === 'string'
            ) {
              messages.push(value);
            }
          },
        );

        if (messages.length > 0) {
          return messages.join('\n');
        }
      }
    }

    return 'Unable to create your account. Please try again.';
  };

  const handleRegister = async () => {
    setError('');

    const validation =
      registerSchema.safeParse(form);

    if (!validation.success) {
      setError(
        validation.error.issues[0]?.message ??
          'Please check your information.',
      );
      return;
    }

    try {
      setLoading(true);

      await authRepository.register(form);

      navigation.navigate('Login');
    } catch (caughtError) {
      console.log(
        'REGISTER ERROR',
        caughtError,
      );

      const message =
        getBackendError(caughtError);

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        <ScrollView
          contentContainerStyle={
            styles.content
          }
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}

          <View style={styles.header}>
            <Text style={styles.title}>
              Create account
            </Text>

            <Text style={styles.subtitle}>
              Create your ServiceConnect customer
              account.
            </Text>
          </View>

          {/* First / Last Name */}

          <View style={styles.row}>
            <View style={styles.half}>
              <Text style={styles.label}>
                First name
              </Text>

              <TextInput
                value={form.firstName}
                onChangeText={value =>
                  updateField(
                    'firstName',
                    value,
                  )
                }
                placeholder="John"
                placeholderTextColor={
                  colors.textMuted
                }
                autoCapitalize="words"
                style={styles.input}
              />
            </View>

            <View style={styles.half}>
              <Text style={styles.label}>
                Last name
              </Text>

              <TextInput
                value={form.lastName}
                onChangeText={value =>
                  updateField(
                    'lastName',
                    value,
                  )
                }
                placeholder="Doe"
                placeholderTextColor={
                  colors.textMuted
                }
                autoCapitalize="words"
                style={styles.input}
              />
            </View>
          </View>

          {/* Email */}

          <Text style={styles.label}>
            Email
          </Text>

          <TextInput
            value={form.email}
            onChangeText={value =>
              updateField('email', value)
            }
            placeholder="john@example.com"
            placeholderTextColor={
              colors.textMuted
            }
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
          />

          {/* Phone */}

          <Text style={styles.label}>
            Phone number
          </Text>

          <TextInput
            value={form.phoneNumber}
            onChangeText={value =>
              updateField(
                'phoneNumber',
                value,
              )
            }
            placeholder="+1234567890"
            placeholderTextColor={
              colors.textMuted
            }
            keyboardType="phone-pad"
            style={styles.input}
          />

          {/* Password */}

          <Text style={styles.label}>
            Password
          </Text>

          <TextInput
            value={form.password}
            onChangeText={value =>
              updateField(
                'password',
                value,
              )
            }
            placeholder="Create a password"
            placeholderTextColor={
              colors.textMuted
            }
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
          />

          <Text style={styles.passwordHint}>
            8+ characters, uppercase, lowercase
            and number
          </Text>

          {/* Confirm Password */}

          <Text style={styles.label}>
            Confirm password
          </Text>

          <TextInput
            value={
              form.passwordConfirmation
            }
            onChangeText={value =>
              updateField(
                'passwordConfirmation',
                value,
              )
            }
            placeholder="Confirm your password"
            placeholderTextColor={
              colors.textMuted
            }
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
          />

          {/* Backend / Validation Error */}

          {error ? (
            <Text style={styles.error}>
              {error}
            </Text>
          ) : null}

          {/* Register Button */}

          <TouchableOpacity
            style={[
              styles.button,
              loading &&
                styles.buttonDisabled,
            ]}
            onPress={handleRegister}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator
                color={colors.white}
              />
            ) : (
              <Text
                style={styles.buttonText}
              >
                Create Account
              </Text>
            )}
          </TouchableOpacity>

          {/* Login */}

          <TouchableOpacity
            style={styles.loginLink}
            onPress={() =>
              navigation.navigate('Login')
            }
            disabled={loading}
          >
            <Text style={styles.loginText}>
              Already have an account?{' '}
              <Text
                style={styles.loginHighlight}
              >
                Sign in
              </Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterScreen;