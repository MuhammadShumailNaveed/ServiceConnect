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

  keyboard: {
    flex: 1,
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
    paddingBottom: 130,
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
    lineHeight: 20,
    marginBottom: spacing.xl,
  },

  label: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '700',
    marginBottom: spacing.xs,
    marginTop: spacing.md,
  },

  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor:
      colors.border,
    borderRadius: 13,
    backgroundColor:
      colors.surface,
    paddingHorizontal:
      spacing.md,
    paddingVertical:
      spacing.sm,
    color: colors.text,
    fontSize: 14,
  },

  notesInput: {
    height: 110,
    paddingTop: spacing.md,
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
