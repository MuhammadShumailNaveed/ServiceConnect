import {
  StyleSheet,
} from 'react-native';

import {
  colors,
} from '../../themes/colors';

export const styles =
  StyleSheet.create({

    // ==================================================
    // CONTAINER
    // ==================================================

    container: {
      flex: 1,

      backgroundColor:
        colors.background,
    },

    content: {
      paddingHorizontal: 20,

      paddingTop: 10,

      paddingBottom: 110,
    },

    center: {
      flex: 1,

      alignItems: 'center',

      justifyContent:
        'center',

      padding: 24,
    },


    // ==================================================
    // HEADER
    // ==================================================

    header: {
      minHeight: 82,

      flexDirection: 'row',

      alignItems: 'flex-start',

      justifyContent:
        'space-between',

      paddingTop: 8,

      marginBottom: 10,
    },

    headerText: {
      flex: 1,

      paddingRight: 12,
    },

    greeting: {
      fontSize: 17,

      lineHeight: 24,

      color:
        colors.textSecondary,

      marginBottom: 4,

      fontWeight: '500',
    },

    username: {
      fontSize: 27,

      lineHeight: 34,

      fontWeight: '800',

      color:
        colors.text,
    },


    // ==================================================
    // NOTIFICATION
    // ==================================================

    notificationButton: {
      width: 58,

      height: 58,

      borderRadius: 29,

      backgroundColor:
        colors.white,

      alignItems: 'center',

      justifyContent: 'center',

      borderWidth: 1,

      borderColor:
        colors.border,

      marginTop: 4,
    },

    notificationIcon: {
      fontSize: 28,

      lineHeight: 32,
    },

    notificationBadge: {
      position: 'absolute',

      top: -3,

      right: -3,

      minWidth: 22,

      height: 22,

      paddingHorizontal: 5,

      borderRadius: 11,

      backgroundColor:
        colors.primary,

      alignItems: 'center',

      justifyContent: 'center',

      borderWidth: 2,

      borderColor:
        colors.background,
    },

    notificationBadgeText: {
      color:
        colors.white,

      fontSize: 11,

      fontWeight: '800',
    },


    // ==================================================
    // LOCATION
    // ==================================================

    locationRow: {
      alignSelf: 'flex-end',

      flexDirection: 'row',

      alignItems: 'center',

      marginBottom: 24,

      paddingVertical: 4,
    },

    locationPin: {
      fontSize: 20,

      marginRight: 7,
    },

    locationText: {
      fontSize: 17,

      fontWeight: '600',

      color:
        colors.primary,
    },


    // ==================================================
    // SEARCH
    // ==================================================

    searchBox: {
      height: 62,

      borderRadius: 18,

      backgroundColor:
        colors.white,

      borderWidth: 1,

      borderColor:
        colors.border,

      flexDirection: 'row',

      alignItems: 'center',

      paddingHorizontal: 18,

      marginBottom: 34,
    },

    searchIcon: {
      fontSize: 25,

      marginRight: 14,
    },

    searchPlaceholder: {
      flex: 1,

      fontSize: 17,

      color:
        colors.textMuted,
    },


    // ==================================================
    // SECTION
    // ==================================================

    sectionHeader: {
      flexDirection: 'row',

      alignItems: 'center',

      justifyContent:
        'space-between',

      marginBottom: 18,
    },

    sectionTitle: {
      fontSize: 23,

      lineHeight: 30,

      fontWeight: '800',

      color:
        colors.text,
    },

    seeAll: {
      fontSize: 16,

      fontWeight: '700',

      color:
        colors.primary,
    },


    // ==================================================
    // CATEGORIES
    // ==================================================

    categoriesContainer: {
      paddingBottom: 28,

      paddingRight: 10,
    },

    categoryItem: {
      width: 82,

      alignItems: 'center',

      marginRight: 26,
    },

    categoryIconBox: {
      width: 76,

      height: 76,

      borderRadius: 22,

      alignItems: 'center',

      justifyContent: 'center',

      marginBottom: 10,
    },

    categoryIcon: {
      fontSize: 34,

      textAlign: 'center',
    },

    categoryName: {
      width: 90,

      textAlign: 'center',

      fontSize: 14,

      color:
        colors.text,

      fontWeight: '500',
    },


    // ==================================================
    // PROVIDERS
    // ==================================================

    providerCard: {
      minHeight: 112,

      flexDirection: 'row',

      alignItems: 'center',

      backgroundColor:
        colors.white,

      borderRadius: 18,

      borderWidth: 1,

      borderColor:
        colors.border,

      padding: 14,

      marginBottom: 14,
    },

    providerAvatar: {
      width: 64,

      height: 64,

      borderRadius: 32,

      backgroundColor:
        '#DDEBFF',

      alignItems: 'center',

      justifyContent: 'center',

      marginRight: 14,
    },

    providerAvatarText: {
      fontSize: 25,

      fontWeight: '800',

      color:
        colors.primary,
    },

    providerInfo: {
      flex: 1,

      minWidth: 0,
    },

    providerNameRow: {
      flexDirection: 'row',

      alignItems: 'center',

      paddingRight: 4,
    },

    providerName: {
      flexShrink: 1,

      fontSize: 17,

      lineHeight: 23,

      fontWeight: '700',

      color:
        colors.text,
    },

    verifiedIcon: {
      fontSize: 18,

      fontWeight: '900',

      color: '#16A34A',

      marginLeft: 5,
    },

    providerCategory: {
      fontSize: 14,

      lineHeight: 20,

      color:
        colors.textSecondary,

      marginTop: 2,
    },

    ratingRow: {
      flexDirection: 'row',

      alignItems: 'center',

      marginTop: 4,
    },

    ratingStar: {
      fontSize: 16,

      color: '#D97706',

      marginRight: 3,
    },

    ratingText: {
      fontSize: 14,

      fontWeight: '700',

      color: '#B45309',
    },

    reviewCount: {
      fontSize: 13,

      color:
        colors.textSecondary,

      marginLeft: 3,
    },

    dot: {
      fontSize: 13,

      color:
        colors.textSecondary,

      marginHorizontal: 6,
    },

    distance: {
      fontSize: 13,

      color:
        colors.textSecondary,
    },


    // ==================================================
    // PRICE
    // ==================================================

    priceContainer: {
      alignItems: 'flex-end',

      justifyContent: 'center',

      minWidth: 72,

      marginLeft: 8,
    },

    price: {
      fontSize: 17,

      lineHeight: 23,

      fontWeight: '800',

      color:
        colors.text,

      textAlign: 'right',
    },

    priceUnit: {
      fontSize: 13,

      color:
        colors.textSecondary,

      marginTop: 1,
    },


    // ==================================================
    // RECENT BOOKINGS
    // ==================================================

    recentBookingCard: {
      minHeight: 90,

      flexDirection: 'row',

      alignItems: 'center',

      backgroundColor:
        colors.white,

      borderWidth: 1,

      borderColor:
        colors.border,

      borderRadius: 16,

      padding: 14,

      marginBottom: 12,
    },

    recentBookingIcon: {
      width: 50,

      height: 50,

      borderRadius: 16,

      alignItems: 'center',

      justifyContent: 'center',

      backgroundColor:
        '#E8F0FE',

      marginRight: 12,
    },

    recentBookingIconText: {
      fontSize: 24,
    },

    recentBookingInfo: {
      flex: 1,

      minWidth: 0,
    },

    recentBookingProvider: {
      fontSize: 15,

      fontWeight: '700',

      color:
        colors.text,
    },

    recentBookingService: {
      fontSize: 13,

      color:
        colors.textSecondary,

      marginTop: 2,
    },

    recentBookingDate: {
      fontSize: 12,

      color:
        colors.textMuted,

      marginTop: 3,
    },

    recentBookingRight: {
      alignItems: 'flex-end',

      marginLeft: 8,
    },

    recentBookingAmount: {
      fontSize: 14,

      fontWeight: '800',

      color:
        colors.text,
    },

    recentBookingStatus: {
      fontSize: 11,

      fontWeight: '700',

      color:
        colors.primary,

      marginTop: 5,

      textTransform: 'capitalize',
    },

    emptyBooking: {
      alignItems: 'center',

      justifyContent: 'center',

      backgroundColor:
        colors.white,

      borderWidth: 1,

      borderColor:
        colors.border,

      borderRadius: 16,

      paddingVertical: 24,

      marginBottom: 20,
    },

    emptyBookingIcon: {
      fontSize: 30,

      marginBottom: 8,
    },

    emptyBookingText: {
      fontSize: 14,

      color:
        colors.textSecondary,
    },


    // ==================================================
    // LOADING
    // ==================================================

    loadingText: {
      marginTop: 14,

      fontSize: 14,

      color:
        colors.textSecondary,

      textAlign: 'center',
    },


    // ==================================================
    // ERROR
    // ==================================================

    errorTitle: {
      fontSize: 21,

      fontWeight: '800',

      color:
        colors.text,

      marginBottom: 8,

      textAlign: 'center',
    },

    errorText: {
      fontSize: 14,

      lineHeight: 21,

      color:
        colors.textSecondary,

      textAlign: 'center',

      marginBottom: 22,
    },

    retryButton: {
      minHeight: 48,

      paddingHorizontal: 28,

      borderRadius: 13,

      backgroundColor:
        colors.primary,

      alignItems: 'center',

      justifyContent: 'center',
    },

    retryText: {
      color:
        colors.white,

      fontSize: 15,

      fontWeight: '700',
    },

  });