import { StyleSheet } from "react-native";
import { colors } from '../../themes/colors';
import { spacing } from '../../themes/spacing';
import { typography } from '../../themes/typography';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  icon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },

  info: {
    flex: 1,
    marginLeft: spacing.md,
  },

  service: {
    ...typography.bodyMedium,
    color: colors.text,
  },

  provider: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },

  date: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },

  right: {
    alignItems: 'flex-end',
  },

  amount: {
    ...typography.bodyMedium,
    color: colors.text,
  },

  status: {
    ...typography.caption,
    marginTop: spacing.xs,
    textTransform: 'capitalize',
  },

  confirmed: {
    color: colors.primary,
  },

  completed: {
    color: colors.success,
  },
});

