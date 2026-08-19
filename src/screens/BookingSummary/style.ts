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
    paddingBottom: 150,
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
    marginBottom: spacing.xl,
  },

  notesCard: {
    backgroundColor:
      colors.surface,
    borderWidth: 1,
    borderColor:
      colors.border,
    borderRadius: 16,
    padding: spacing.md,
    marginTop: spacing.md,
  },

  notesTitle: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '700',
  },

  notes: {
    ...typography.bodySmall,
    color:
      colors.textSecondary,
    lineHeight: 20,
    marginTop: spacing.sm,
  },

  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      colors.primaryLight,
    borderRadius: 14,
    padding: spacing.md,
    marginTop: spacing.lg,
  },

  noticeIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
  },

  noticeText: {
    ...typography.caption,
    color: colors.textSecondary,
    flex: 1,
    lineHeight: 18,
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

  totalRow: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },

  totalLabel: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '700',
  },

  total: {
    ...typography.h2,
    color: colors.primary,
  },

  button: {
    height: 54,
    borderRadius: 14,
    backgroundColor:
      colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  submittingButton: {
    opacity: 0.8,
  },

  buttonText: {
    ...typography.button,
    color: colors.white,
  },
});