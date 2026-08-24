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

    /*
     * SCREEN
     */
    container: {
      flex: 1,
      backgroundColor:
        colors.background,
    },

    /*
     * HEADER
     */
    header: {
      paddingHorizontal:
        spacing.lg,

      paddingTop:
        spacing.lg,

      paddingBottom:
        spacing.sm,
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

    /*
     * FILTER SCROLL
     *
     * Fixed height prevents
     * filter buttons from
     * stretching vertically.
     */
    filterScroll: {
      flexGrow: 0,
      flexShrink: 0,
    },

    /*
     * FILTER CONTAINER
     *
     * alignItems: center is the
     * important fix here.
     */
    filterContainer: {
      paddingHorizontal:
        spacing.lg,

      paddingVertical:
        spacing.sm,

      alignItems: 'center',

      gap: spacing.sm,
    },

    /*
     * FILTER BUTTON
     */
    filterButton: {
      height: 48,

      paddingHorizontal:
        spacing.lg,

      borderRadius: 24,

      backgroundColor:
        colors.surface,

      borderWidth: 1,

      borderColor:
        colors.border,

      alignItems: 'center',

      justifyContent: 'center',
    },

    /*
     * SELECTED FILTER
     */
    selectedFilter: {
      backgroundColor:
        colors.primary,

      borderColor:
        colors.primary,
    },

    /*
     * FILTER TEXT
     */
    filterText: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      fontWeight: '600',

      textAlign: 'center',
    },

    selectedFilterText: {
      color: colors.white,
    },

    /*
     * BOOKING CONTENT
     */
    content: {
      paddingHorizontal:
        spacing.lg,

      paddingTop:
        spacing.sm,

      paddingBottom:
        spacing.xl * 2,

      flexGrow: 1,
    },

    /*
     * LOADING
     */
    loading: {
      minHeight: 300,

      alignItems: 'center',

      justifyContent: 'center',
    },

    loadingText: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      marginTop:
        spacing.md,
    },

    /*
     * FETCHING
     */
    fetching: {
      paddingVertical:
        spacing.md,

      alignItems: 'center',
    },

    /*
     * EMPTY STATE
     */
    emptyContainer: {
      flex: 1,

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

      color:
        colors.text,
    },

    emptyText: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      textAlign: 'center',

      marginTop:
        spacing.sm,

      lineHeight: 20,
    },

    /*
     * ERROR STATE
     */
    errorContainer: {
      minHeight: 320,

      alignItems: 'center',

      justifyContent: 'center',

      paddingHorizontal:
        spacing.xl,
    },

    errorTitle: {
      ...typography.h3,

      color:
        colors.text,

      textAlign: 'center',
    },

    errorText: {
      ...typography.bodySmall,

      color:
        colors.textSecondary,

      textAlign: 'center',

      marginTop:
        spacing.sm,

      lineHeight: 20,
    },

    retryButton: {
      marginTop:
        spacing.lg,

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

      color:
        colors.white,
    },
  });