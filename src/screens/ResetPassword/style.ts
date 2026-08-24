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


    content: {
      flex: 1,
      justifyContent:
        'center',
      paddingHorizontal:
        spacing.xxl,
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
      marginBottom:
        spacing.xxl,
    },


    label: {
      ...typography.bodyMedium,
      color:
        colors.text,
      marginBottom:
        spacing.sm,
    },


    confirmLabel: {
      ...typography.bodyMedium,
      color:
        colors.text,
      marginTop:
        spacing.xl,
      marginBottom:
        spacing.sm,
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


    error: {
      ...typography.bodySmall,
      color:
        colors.error,
      marginTop:
        spacing.md,
    },


    success: {
      ...typography.bodySmall,
      color:
        colors.success,
      marginTop:
        spacing.md,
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


    backButton: {
      alignItems:
        'center',
      marginTop:
        spacing.xl,
    },


    backText: {
      ...typography.bodyMedium,
      color:
        colors.primary,
    },

  });