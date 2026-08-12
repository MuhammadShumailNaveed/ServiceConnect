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
    } catch {
      setError(
        'Unable to create your account. Please try again.',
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
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>
              Create account
            </Text>

            <Text style={styles.subtitle}>
              Create your ServiceConnect customer account.
            </Text>
          </View>

          <View style={styles.row}>
            <View style={styles.half}>
              <Text style={styles.label}>
                First name
              </Text>

              <TextInput
                value={form.firstName}
                onChangeText={value =>
                  updateField('firstName', value)
                }
                placeholder="John"
                placeholderTextColor={colors.textMuted}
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
                  updateField('lastName', value)
                }
                placeholder="Doe"
                placeholderTextColor={colors.textMuted}
                style={styles.input}
              />
            </View>
          </View>

          <Text style={styles.label}>Email</Text>

          <TextInput
            value={form.email}
            onChangeText={value =>
              updateField('email', value)
            }
            placeholder="john@example.com"
            placeholderTextColor={colors.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          <Text style={styles.label}>Phone number</Text>

          <TextInput
            value={form.phoneNumber}
            onChangeText={value =>
              updateField('phoneNumber', value)
            }
            placeholder="+1234567890"
            placeholderTextColor={colors.textMuted}
            keyboardType="phone-pad"
            style={styles.input}
          />

          <Text style={styles.label}>Password</Text>

          <TextInput
            value={form.password}
            onChangeText={value =>
              updateField('password', value)
            }
            placeholder="Create a password"
            placeholderTextColor={colors.textMuted}
            secureTextEntry
            style={styles.input}
          />

          <Text style={styles.passwordHint}>
            8+ characters, uppercase, lowercase and number
          </Text>

          <Text style={styles.label}>
            Confirm password
          </Text>

          <TextInput
            value={form.passwordConfirmation}
            onChangeText={value =>
              updateField(
                'passwordConfirmation',
                value,
              )
            }
            placeholder="Confirm your password"
            placeholderTextColor={colors.textMuted}
            secureTextEntry
            style={styles.input}
          />

          {error ? (
            <Text style={styles.error}>{error}</Text>
          ) : null}

          <TouchableOpacity
            style={styles.button}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator
                color={colors.white}
              />
            ) : (
              <Text style={styles.buttonText}>
                Create Account
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginLink}
            onPress={() =>
              navigation.navigate('Login')
            }
          >
            <Text style={styles.loginText}>
              Already have an account?{' '}
              <Text style={styles.loginHighlight}>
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