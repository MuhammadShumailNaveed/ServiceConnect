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

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    ...typography.h3,
    color: colors.primary,
  },

  info: {
    flex: 1,
    marginLeft: spacing.md,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  name: {
    ...typography.bodyMedium,
    color: colors.text,
    maxWidth: '85%',
  },

  verified: {
    color: colors.success,
    fontWeight: '700',
    marginLeft: spacing.xs,
  },

  category: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },

  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },

  rating: {
    ...typography.caption,
    color: colors.warning,
    fontWeight: '600',
  },

  reviews: {
    ...typography.caption,
    color: colors.textMuted,
    marginLeft: 3,
  },

  distance: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },

  priceContainer: {
    alignItems: 'flex-end',
  },

  price: {
    ...typography.bodyMedium,
    color: colors.text,
  },

  hour: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
