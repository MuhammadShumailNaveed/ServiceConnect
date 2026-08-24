import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  updateUser,
} from '../../store/authSlice';

import type {
  RootStackParamList,
} from '../../navigation/RootNavigator';

import { colors } from '../../themes/colors';
import { spacing } from '../../themes/spacing';
import { typography } from '../../themes/typography';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'EditProfile'
>;

const EditProfileScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  const user = useAppSelector(
    state => state.auth.user,
  );

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!user) {
      return;
    }

    setFirstName(user.firstName ?? '');
    setLastName(user.lastName ?? '');
    setEmail(user.email ?? '');
    setPhone(user.phoneNumber ?? '');
  }, [user]);

  const validateForm = () => {
    if (!firstName.trim()) {
      Alert.alert(
        'Required',
        'Please enter your first name.',
      );
      return false;
    }

    if (!lastName.trim()) {
      Alert.alert(
        'Required',
        'Please enter your last name.',
      );
      return false;
    }

    if (!email.trim()) {
      Alert.alert(
        'Required',
        'Please enter your email address.',
      );
      return false;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      Alert.alert(
        'Invalid Email',
        'Please enter a valid email address.',
      );
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    if (!user) {
      Alert.alert(
        'Error',
        'User information is not available.',
      );
      return;
    }

    try {
      setIsSaving(true);

      /*
       * Frontend-only update for now.
       *
       * During API integration this action will be
       * connected to the real profile update endpoint.
       */

      dispatch(
        updateUser({
          ...user,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phoneNumber: phone.trim(),
        }),
      );

      Alert.alert(
        'Profile Updated',
        'Your profile has been updated successfully.',
        [
          {
            text: 'OK',
            onPress: () => {
              navigation.goBack();
            },
          },
        ],
      );
    } catch (error) {
      Alert.alert(
        'Update Failed',
        'Unable to update your profile. Please try again.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>
          Profile unavailable
        </Text>

        <Text style={styles.emptyMessage}>
          We couldn't load your profile information.
        </Text>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryButtonText}>
            Go Back
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
          style={styles.headerButton}
        >
          <Text style={styles.backIcon}>
            ‹
          </Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Edit Profile
        </Text>

        <View style={styles.headerButton} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View style={styles.introContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {firstName
                ? firstName
                    .charAt(0)
                    .toUpperCase()
                : 'U'}
            </Text>
          </View>

          <Text style={styles.introTitle}>
            Personal Information
          </Text>

          <Text style={styles.introMessage}>
            Keep your profile information up to date.
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              First Name
            </Text>

            <TextInput
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Enter first name"
              placeholderTextColor={
                colors.textMuted
              }
              autoCapitalize="words"
              returnKeyType="next"
              style={styles.input}
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              Last Name
            </Text>

            <TextInput
              value={lastName}
              onChangeText={setLastName}
              placeholder="Enter last name"
              placeholderTextColor={
                colors.textMuted
              }
              autoCapitalize="words"
              returnKeyType="next"
              style={styles.input}
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              Email Address
            </Text>

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter email address"
              placeholderTextColor={
                colors.textMuted
              }
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
              returnKeyType="next"
              style={styles.input}
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              Phone Number
            </Text>

            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter phone number"
              placeholderTextColor={
                colors.textMuted
              }
              keyboardType="phone-pad"
              returnKeyType="done"
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.noteContainer}>
          <Text style={styles.noteTitle}>
            Profile information
          </Text>

          <Text style={styles.noteText}>
            Your email address and personal information
            are used to identify your customer account.
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          disabled={isSaving}
          onPress={handleSave}
          style={[
            styles.primaryButton,
            isSaving && styles.disabledButton,
          ]}
        >
          {isSaving ? (
            <ActivityIndicator
              size="small"
              color={colors.white}
            />
          ) : (
            <Text style={styles.primaryButtonText}>
              Save Changes
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          disabled={isSaving}
          onPress={() => navigation.goBack()}
          style={styles.cancelButton}
        >
          <Text style={styles.cancelButtonText}>
            Cancel
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    height: 64,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
  },

  headerButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backIcon: {
    fontSize: 38,
    lineHeight: 40,
    color: colors.text,
  },

  headerTitle: {
    ...typography.h3,
    color: colors.text,
  },

  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },

  introContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },

  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },

  avatarText: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.primary,
  },

  introTitle: {
    ...typography.h3,
    color: colors.text,
    textAlign: 'center',
  },

  introMessage: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },

  form: {
    width: '100%',
  },

  fieldContainer: {
    marginBottom: spacing.md,
  },

  label: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },

  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    color: colors.text,
    ...typography.bodySmall,
  },

  noteContainer: {
    backgroundColor: colors.primaryLight,
    borderRadius: 14,
    padding: spacing.md,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },

  noteTitle: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '800',
    marginBottom: 4,
  },

  noteText: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
  },

  primaryButton: {
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },

  primaryButtonText: {
    ...typography.bodySmall,
    color: colors.white,
    fontWeight: '800',
  },

  disabledButton: {
    opacity: 0.65,
  },

  cancelButton: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },

  cancelButtonText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '700',
  },

  emptyContainer: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },

  emptyTitle: {
    ...typography.h3,
    color: colors.text,
    textAlign: 'center',
  },

  emptyMessage: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
});

export default EditProfileScreen;