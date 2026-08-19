
import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      colors.background,
  },

  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal:
      spacing.lg,
    paddingTop:
      spacing.xxl * 2,
  },

  successCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor:
      colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  check: {
    fontSize: 48,
    color: colors.primary,
    fontWeight: '700',
  },

  title: {
    ...typography.h1,
    color: colors.text,
    textAlign: 'center',
    marginTop: spacing.xl,
  },

  subtitle: {
    ...typography.bodySmall,
    color:
      colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },

  card: {
    width: '100%',
    backgroundColor:
      colors.surface,
    borderWidth: 1,
    borderColor:
      colors.border,
    borderRadius: 18,
    padding: spacing.lg,
    marginTop: spacing.xxl,
  },

  cardLabel: {
    ...typography.caption,
    color:
      colors.textMuted,
  },

  bookingId: {
    ...typography.bodyMedium,
    color: colors.primary,
    fontWeight: '800',
    marginTop: 4,
  },

  value: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '600',
    marginTop: 4,
  },

  divider: {
    height: 1,
    backgroundColor:
      colors.border,
    marginVertical:
      spacing.md,
  },

  info: {
    ...typography.caption,
    color:
      colors.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: spacing.lg,
  },

  bottom: {
    padding: spacing.lg,
  },

  button: {
    height: 54,
    borderRadius: 14,
    backgroundColor:
      colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    ...typography.button,
    color: colors.white,
  },
});
