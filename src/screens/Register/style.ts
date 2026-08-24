import {
  StyleSheet,
} from 'react-native';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

export const styles =
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor:
        colors.background,
    },

    flex: {
      flex: 1,
    },

    content: {
      padding:
        spacing.xxl,
      paddingBottom:
        spacing.huge,
    },

    header: {
      marginBottom:
        spacing.xl,
    },

    title: {
      ...typography.h1,
      color:
        colors.text,
    },

    subtitle: {
      ...typography.body,
      color:
        colors.textSecondary,
      marginTop:
        spacing.sm,
    },

    row: {
      flexDirection:
        'row',
      gap:
        spacing.md,
    },

    half: {
      flex: 1,
    },

    label: {
      ...typography.bodyMedium,
      color:
        colors.text,
      marginBottom:
        spacing.sm,
      marginTop:
        spacing.lg,
    },

    input: {
      height: 52,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 12,
      paddingHorizontal:
        spacing.lg,
      backgroundColor:
        colors.surface,
      color:
        colors.text,
      fontSize: 16,
    },

    passwordHint: {
      ...typography.caption,
      color:
        colors.textMuted,
      marginTop:
        spacing.sm,
    },

    error: {
      ...typography.bodySmall,
      color:
        colors.error,
      marginTop:
        spacing.lg,
      lineHeight: 20,
    },

    button: {
      height: 52,
      borderRadius: 12,
      backgroundColor:
        colors.primary,
      justifyContent:
        'center',
      alignItems:
        'center',
      marginTop:
        spacing.xxl,
    },

    buttonDisabled: {
      opacity: 0.7,
    },

    buttonText: {
      ...typography.button,
      color:
        colors.white,
    },

    loginLink: {
      alignItems:
        'center',
      marginTop:
        spacing.xl,
    },

    loginText: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
    },

    loginHighlight: {
      color:
        colors.primary,
      fontWeight:
        '600',
    },
  });