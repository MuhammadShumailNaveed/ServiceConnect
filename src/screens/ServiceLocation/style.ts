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

    // ================================================
    // SCREEN
    // ================================================

    container: {
      flex: 1,
      backgroundColor:
        colors.background,
    },

    keyboard: {
      flex: 1,
    },


    // ================================================
    // HEADER
    // ================================================

    header: {
      height: 58,
      flexDirection:
        'row',
      alignItems:
        'center',
      justifyContent:
        'space-between',
      paddingHorizontal:
        spacing.md,
      backgroundColor:
        colors.surface,
      borderBottomWidth:
        1,
      borderBottomColor:
        colors.border,
    },

    backButton: {
      width: 40,
      height: 40,
      justifyContent:
        'center',
      alignItems:
        'center',
    },

    backIcon: {
      fontSize: 38,
      color:
        colors.text,
      fontWeight:
        '300',
    },

    title: {
      ...typography.bodyMedium,
      color:
        colors.text,
      fontWeight:
        '700',
    },

    placeholder: {
      width: 40,
    },


    // ================================================
    // CONTENT
    // ================================================

    content: {
      padding:
        spacing.lg,
      paddingBottom:
        150,
    },

    heading: {
      ...typography.h2,
      color:
        colors.text,
      marginTop:
        spacing.md,
    },

    subtitle: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      marginTop:
        spacing.sm,
      lineHeight:
        20,
      marginBottom:
        spacing.xl,
    },


    // ================================================
    // LABEL
    // ================================================

    label: {
      ...typography.bodySmall,
      color:
        colors.text,
      fontWeight:
        '700',
      marginBottom:
        spacing.xs,
      marginTop:
        spacing.md,
    },


    // ================================================
    // SELECTED ADDRESS CARD
    // ================================================

    addressCard: {
      flexDirection:
        'row',
      alignItems:
        'center',
      minHeight:
        105,
      padding:
        spacing.md,
      borderRadius:
        15,
      borderWidth:
        1.5,
      borderColor:
        colors.primary,
      backgroundColor:
        colors.surface,
    },

    addressIconContainer: {
      width: 44,
      height: 44,
      borderRadius:
        22,
      alignItems:
        'center',
      justifyContent:
        'center',
      backgroundColor:
        colors.primaryLight,
      marginRight:
        spacing.md,
    },

    addressIcon: {
      fontSize: 22,
      color:
        colors.primary,
      fontWeight:
        '700',
    },

    addressInfo: {
      flex: 1,
      paddingRight:
        spacing.sm,
    },

    addressTitleRow: {
      flexDirection:
        'row',
      alignItems:
        'center',
      marginBottom:
        4,
    },

    addressLabel: {
      ...typography.bodyMedium,
      color:
        colors.text,
      fontWeight:
        '800',
    },

    defaultBadge: {
      marginLeft:
        spacing.sm,
      paddingHorizontal:
        8,
      paddingVertical:
        3,
      borderRadius:
        8,
      backgroundColor:
        colors.primaryLight,
    },

    defaultBadgeText: {
      ...typography.caption,
      color:
        colors.primary,
      fontWeight:
        '700',
    },

    addressLine: {
      ...typography.bodySmall,
      color:
        colors.text,
      lineHeight:
        19,
    },

    cityLine: {
      ...typography.caption,
      color:
        colors.textSecondary,
      marginTop:
        2,
    },

    selectedIndicator: {
      width: 26,
      height: 26,
      borderRadius:
        13,
      alignItems:
        'center',
      justifyContent:
        'center',
      backgroundColor:
        colors.primary,
    },

    checkmark: {
      color:
        colors.white,
      fontSize: 16,
      fontWeight:
        '800',
    },


    // ================================================
    // NO ADDRESS
    // ================================================

    noAddressCard: {
      minHeight:
        150,
      borderRadius:
        15,
      borderWidth:
        1,
      borderColor:
        colors.border,
      backgroundColor:
        colors.surface,
      alignItems:
        'center',
      justifyContent:
        'center',
      padding:
        spacing.lg,
    },

    noAddressIcon: {
      fontSize: 34,
      marginBottom:
        spacing.sm,
    },

    noAddressTitle: {
      ...typography.bodyMedium,
      color:
        colors.text,
      fontWeight:
        '800',
    },

    noAddressText: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      textAlign:
        'center',
      lineHeight:
        19,
      marginTop:
        spacing.xs,
      maxWidth:
        290,
    },


    // ================================================
    // CHANGE ADDRESS
    // ================================================

    changeAddressButton: {
      minHeight:
        48,
      flexDirection:
        'row',
      alignItems:
        'center',
      justifyContent:
        'center',
      marginTop:
        spacing.sm,
      borderRadius:
        12,
      backgroundColor:
        colors.primaryLight,
    },

    changeAddressIcon: {
      fontSize: 20,
      color:
        colors.primary,
      fontWeight:
        '700',
      marginRight:
        spacing.sm,
    },

    changeAddressText: {
      ...typography.button,
      color:
        colors.primary,
    },


    // ================================================
    // NOTES
    // ================================================

    input: {
      minHeight:
        52,
      borderWidth:
        1,
      borderColor:
        colors.border,
      borderRadius:
        13,
      backgroundColor:
        colors.surface,
      paddingHorizontal:
        spacing.md,
      paddingVertical:
        spacing.sm,
      color:
        colors.text,
      fontSize:
        14,
    },

    notesInput: {
      height:
        110,
      paddingTop:
        spacing.md,
    },

    notesHint: {
      ...typography.caption,
      color:
        colors.textSecondary,
      lineHeight:
        18,
      marginTop:
        spacing.xs,
    },


    // ================================================
    // BOTTOM
    // ================================================

    bottom: {
      position:
        'absolute',
      bottom:
        0,
      left:
        0,
      right:
        0,
      padding:
        spacing.lg,
      backgroundColor:
        colors.surface,
      borderTopWidth:
        1,
      borderTopColor:
        colors.border,
    },

    button: {
      height:
        54,
      borderRadius:
        14,
      backgroundColor:
        colors.primary,
      alignItems:
        'center',
      justifyContent:
        'center',
    },

    disabledButton: {
      opacity:
        0.45,
    },

    buttonText: {
      ...typography.button,
      color:
        colors.white,
    },

  });