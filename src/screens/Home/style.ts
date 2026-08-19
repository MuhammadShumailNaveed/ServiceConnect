import { colors } from "../../themes/colors";
import { StyleSheet } from "react-native";
import { spacing } from '../../themes/spacing';
import { typography } from '../../themes/typography';
export const styles = StyleSheet.create({
  notificationWrapper: {
  position: 'relative',
  width: 42,
  height: 42,
},
headerActions: {
  alignItems: 'flex-end',
  justifyContent: 'center',
  gap: spacing.xs,
},
notificationButton: {
  width: 42,
  height: 42,
  borderRadius: 21,
  backgroundColor: colors.surface,
  borderWidth: 1,
  borderColor: colors.border,
  alignItems: 'center',
  justifyContent: 'center',
},

bell: {
  fontSize: 20,
},

notificationBadge: {
  position: 'absolute',
  top: -5,
  right: -5,
  minWidth: 19,
  height: 19,
  paddingHorizontal: 4,
  borderRadius: 10,
  backgroundColor: colors.primary,
  alignItems: 'center',
  justifyContent: 'center',
  borderWidth: 2,
  borderColor: colors.background,
},

notificationBadgeText: {
  color: colors.white,
  fontSize: 10,
  fontWeight: '800',
  textAlign: 'center',
},
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: spacing.lg,
    paddingBottom: spacing.huge,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxl,
  },

  loadingText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.lg,
  },

  header: {
    marginBottom: spacing.xl,
  },

  greeting: {
    ...typography.body,
    color: colors.textSecondary,
  },

  username: {
    ...typography.h2,
    color: colors.text,
    marginTop: spacing.xs,
  },

  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
  },

  locationIcon: {
    fontSize: 16,
  },

  locationText: {
    ...typography.bodySmall,
    color: colors.primary,
    marginLeft: spacing.xs,
  },

  searchContainer: {
    height: 54,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xxl,
  },

  searchIcon: {
    fontSize: 18,
  },

  searchPlaceholder: {
    ...typography.body,
    color: colors.textMuted,
    marginLeft: spacing.md,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },

  sectionTitle: {
    ...typography.h3,
    color: colors.text,
  },

  seeAll: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: '600',
  },

  horizontalContent: {
    paddingBottom: spacing.sm,
  },

  categoryCard: {
    width: 82,
    alignItems: 'center',
    marginRight: spacing.md,
  },

  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  categoryEmoji: {
    fontSize: 26,
  },

  categoryName: {
    ...typography.caption,
    color: colors.text,
    marginTop: spacing.sm,
    textAlign: 'center',
  },

  providerCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  providerAvatar: {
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

  providerInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },

  providerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  providerName: {
    ...typography.bodyMedium,
    color: colors.text,
  },

  verified: {
    marginLeft: spacing.xs,
    color: colors.success,
    fontWeight: '700',
  },

  providerCategory: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },

  providerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },

  rating: {
    ...typography.caption,
    color: colors.warning,
    fontWeight: '600',
  },

  reviewCount: {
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

  bookingCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  bookingIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },

  bookingInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },

  bookingService: {
    ...typography.bodyMedium,
    color: colors.text,
  },

  bookingProvider: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },

  bookingDate: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },

  bookingRight: {
    alignItems: 'flex-end',
  },

  bookingAmount: {
    ...typography.bodyMedium,
    color: colors.text,
  },

  bookingStatus: {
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

  errorTitle: {
    ...typography.h3,
    color: colors.text,
  },

  errorText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },

  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: 12,
    marginTop: spacing.xl,
  },

  retryText: {
    ...typography.button,
    color: colors.white,
  },
});
