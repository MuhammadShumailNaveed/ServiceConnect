import { StyleSheet } from "react-native";

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      colors.background,
  },

  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
    paddingHorizontal:
      spacing.md,
    borderBottomWidth: 1,
    borderBottomColor:
      colors.border,
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent:
      'center',
    alignItems: 'center',
  },

  backIcon: {
    fontSize: 38,
    color: colors.text,
    fontWeight: '300',
  },

  title: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '700',
  },

  placeholder: {
    width: 40,
  },

  content: {
    padding: spacing.lg,
    paddingBottom: 120,
  },

  heading: {
    ...typography.h2,
    color: colors.text,
    marginTop: spacing.md,
  },

  subtitle: {
    ...typography.bodySmall,
    color:
      colors.textSecondary,
    marginTop: spacing.sm,
  },

  dateContainer: {
    marginTop: spacing.xl,
  },

  timeHeading: {
    ...typography.h3,
    color: colors.text,
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
  },

  bottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    backgroundColor:
      colors.surface,
    borderTopWidth: 1,
    borderTopColor:
      colors.border,
  },

  button: {
    height: 54,
    borderRadius: 14,
    backgroundColor:
      colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.45,
  },

  buttonText: {
    ...typography.button,
    color: colors.white,
  },
});
