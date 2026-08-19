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

export const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        colors.background,
    },

    header: {
      paddingHorizontal:
        spacing.lg,
      paddingTop:
        spacing.lg,
      paddingBottom:
        spacing.md,
    },

    title: {
      ...typography.h2,
      color: colors.text,
    },

    subtitle: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      marginTop: 4,
    },

    filterContainer: {
      paddingHorizontal:
        spacing.lg,
      paddingBottom:
        spacing.md,
      gap: spacing.sm,
    },

    filterButton: {
      paddingHorizontal:
        spacing.md,
      paddingVertical:
        spacing.sm,
      borderRadius: 999,
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.border,
    },

    selectedFilter: {
      backgroundColor:
        colors.primary,
      borderColor:
        colors.primary,
    },

    filterText: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      fontWeight: '600',
    },

    selectedFilterText: {
      color: colors.white,
    },

    content: {
      paddingHorizontal:
        spacing.lg,
      paddingBottom:
        spacing.xl * 2,
    },

    loading: {
      minHeight: 300,
      alignItems: 'center',
      justifyContent: 'center',
    },

    loadingText: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      marginTop: spacing.md,
    },

    fetching: {
      paddingVertical:
        spacing.md,
      alignItems: 'center',
    },

    emptyContainer: {
      minHeight: 320,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal:
        spacing.xl,
    },

    emptyIcon: {
      fontSize: 44,
      marginBottom:
        spacing.md,
    },

    emptyTitle: {
      ...typography.h3,
      color: colors.text,
    },

    emptyText: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      textAlign: 'center',
      marginTop: spacing.sm,
      lineHeight: 20,
    },

    errorContainer: {
      minHeight: 320,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal:
        spacing.xl,
    },

    errorTitle: {
      ...typography.h3,
      color: colors.text,
      textAlign: 'center',
    },

    errorText: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      textAlign: 'center',
      marginTop: spacing.sm,
      lineHeight: 20,
    },

    retryButton: {
      marginTop: spacing.lg,
      backgroundColor:
        colors.primary,
      paddingHorizontal:
        spacing.xl,
      paddingVertical:
        spacing.sm,
      borderRadius: 12,
    },

    retryText: {
      ...typography.button,
      color: colors.white,
    },
  });
