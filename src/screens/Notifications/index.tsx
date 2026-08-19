import React, {
  useMemo,
  useState,
} from 'react';

import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useNavigation,
} from '@react-navigation/native';

import type {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import type {
  RootStackParamList,
} from '../../navigation/RootNavigator';

import {
  mockNotifications,
  MockNotification,
} from '../../mocks/notifications.mock';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

type NavigationProp =
  NativeStackNavigationProp<
    RootStackParamList,
    'Notifications'
  >;

const NotificationsScreen =
  () => {
    const navigation =
      useNavigation<NavigationProp>();

    const [
      notifications,
      setNotifications,
    ] = useState<MockNotification[]>(
      mockNotifications,
    );

    const unreadCount =
      useMemo(
        () =>
          notifications.filter(
            notification =>
              !notification.isRead,
          ).length,
        [notifications],
      );

    const getIcon =
      (
        type: MockNotification['type'],
      ) => {
        switch (type) {
          case 'booking_created':
            return '📅';

          case 'booking_accepted':
            return '✓';

          case 'booking_rejected':
            return '✕';

          case 'booking_completed':
            return '✓';

          case 'message':
            return '💬';

          case 'review':
            return '★';

          default:
            return '🔔';
        }
      };

    const getIconStyle =
      (
        type: MockNotification['type'],
      ) => {
        switch (type) {
          case 'booking_rejected':
            return styles.dangerIcon;

          case 'message':
            return styles.messageIcon;

          case 'review':
            return styles.reviewIcon;

          default:
            return styles.defaultIcon;
        }
      };

    const markAsRead =
      (id: string) => {
        setNotifications(
          previous =>
            previous.map(
              notification =>
                notification.id === id
                  ? {
                      ...notification,
                      isRead: true,
                    }
                  : notification,
            ),
        );
      };

    const markAllAsRead =
      () => {
        if (
          unreadCount === 0
        ) {
          return;
        }

        setNotifications(
          previous =>
            previous.map(
              notification => ({
                ...notification,
                isRead: true,
              }),
            ),
        );
      };

    const handleNotificationPress =
      (
        notification: MockNotification,
      ) => {
        markAsRead(
          notification.id,
        );

        /*
         * If the notification is related
         * to a booking, open that booking.
         *
         * Backend integration will later
         * provide the real booking_id.
         */

        if (
          notification.bookingId
        ) {
          navigation.navigate(
            'BookingDetails',
            {
              bookingId:
                notification.bookingId,
            },
          );

          return;
        }

        if (
          notification.type ===
          'review'
        ) {
          if (
            notification.bookingId
          ) {
            navigation.navigate(
              'ReviewBooking',
              {
                bookingId:
                  notification.bookingId,
              },
            );
          }

          return;
        }

        Alert.alert(
          notification.title,
          notification.message,
        );
      };

    return (
      <SafeAreaView
        style={styles.container}
      >
        {/* HEADER */}

        <View
          style={styles.header}
        >
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              navigation.goBack()
            }
            style={
              styles.headerButton
            }
          >
            <Text
              style={styles.backIcon}
            >
              ‹
            </Text>
          </TouchableOpacity>

          <View
            style={
              styles.headerTitleContainer
            }
          >
            <Text
              style={
                styles.headerTitle
              }
            >
              Notifications
            </Text>

            {unreadCount > 0 && (
              <View
                style={
                  styles.unreadBadge
                }
              >
                <Text
                  style={
                    styles.unreadBadgeText
                  }
                >
                  {unreadCount}
                </Text>
              </View>
            )}
          </View>

          <View
            style={
              styles.headerButton
            }
          />
        </View>

        {/* ACTION BAR */}

        {notifications.length > 0 && (
          <View
            style={
              styles.actionBar
            }
          >
            <Text
              style={
                styles.actionBarText
              }
            >
              {unreadCount === 0
                ? 'All caught up'
                : `${unreadCount} unread ${
                    unreadCount === 1
                      ? 'notification'
                      : 'notifications'
                  }`}
            </Text>

            {unreadCount > 0 && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={
                  markAllAsRead
                }
              >
                <Text
                  style={
                    styles.markAllText
                  }
                >
                  Mark all as read
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* LIST */}

        <ScrollView
          showsVerticalScrollIndicator={
            false
          }
          contentContainerStyle={
            notifications.length ===
            0
              ? styles.emptyContent
              : styles.listContent
          }
        >
          {notifications.length ===
          0 ? (
            <View
              style={
                styles.emptyContainer
              }
            >
              <View
                style={
                  styles.emptyIconContainer
                }
              >
                <Text
                  style={
                    styles.emptyIcon
                  }
                >
                  🔔
                </Text>
              </View>

              <Text
                style={
                  styles.emptyTitle
                }
              >
                No notifications
              </Text>

              <Text
                style={
                  styles.emptyText
                }
              >
                You're all caught up.
                We'll notify you when
                something important
                happens.
              </Text>
            </View>
          ) : (
            notifications.map(
              notification => {
                const iconStyle =
                  getIconStyle(
                    notification.type,
                  );

                return (
                  <TouchableOpacity
                    key={
                      notification.id
                    }
                    activeOpacity={0.75}
                    onPress={() =>
                      handleNotificationPress(
                        notification,
                      )
                    }
                    style={[
                      styles.notificationCard,
                      !notification.isRead &&
                        styles.unreadCard,
                    ]}
                  >
                    {/* ICON */}

                    <View
                      style={[
                        styles.iconContainer,
                        iconStyle,
                      ]}
                    >
                      <Text
                        style={
                          styles.iconText
                        }
                      >
                        {getIcon(
                          notification.type,
                        )}
                      </Text>
                    </View>

                    {/* CONTENT */}

                    <View
                      style={
                        styles.notificationContent
                      }
                    >
                      <View
                        style={
                          styles.titleRow
                        }
                      >
                        <Text
                          style={
                            styles.notificationTitle
                          }
                          numberOfLines={
                            1
                          }
                        >
                          {
                            notification.title
                          }
                        </Text>

                        {!notification.isRead && (
                          <View
                            style={
                              styles.unreadDot
                            }
                          />
                        )}
                      </View>

                      <Text
                        style={
                          styles.notificationMessage
                        }
                        numberOfLines={2}
                      >
                        {
                          notification.message
                        }
                      </Text>

                      <Text
                        style={
                          styles.notificationTime
                        }
                      >
                        {
                          notification.createdAt
                        }
                      </Text>
                    </View>

                    {/* ARROW */}

                    <Text
                      style={
                        styles.arrow
                      }
                    >
                      ›
                    </Text>
                  </TouchableOpacity>
                );
              },
            )
          )}
        </ScrollView>
      </SafeAreaView>
    );
  };

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        colors.background,
    },

    header: {
      height: 64,
      backgroundColor:
        colors.surface,
      borderBottomWidth: 1,
      borderBottomColor:
        colors.border,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
      paddingHorizontal:
        spacing.sm,
    },

    headerButton: {
      width: 42,
      height: 42,
      alignItems: 'center',
      justifyContent: 'center',
    },

    backIcon: {
      fontSize: 38,
      lineHeight: 40,
      color: colors.text,
    },

    headerTitleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    headerTitle: {
      ...typography.h3,
      color: colors.text,
    },

    unreadBadge: {
      minWidth: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor:
        colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: spacing.xs,
      paddingHorizontal: 5,
    },

    unreadBadgeText: {
      fontSize: 11,
      fontWeight: '800',
      color: colors.white,
    },

    actionBar: {
      minHeight: 48,
      backgroundColor:
        colors.surface,
      borderBottomWidth: 1,
      borderBottomColor:
        colors.border,
      paddingHorizontal:
        spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
    },

    actionBarText: {
      ...typography.caption,
      color: colors.textSecondary,
    },

    markAllText: {
      ...typography.caption,
      color: colors.primary,
      fontWeight: '800',
    },

    listContent: {
      padding:
        spacing.md,
      paddingBottom:
        spacing.xxl,
    },

    notificationCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 16,
      padding:
        spacing.md,
      marginBottom:
        spacing.sm,
    },

    unreadCard: {
      borderColor:
        colors.primaryLight,
      backgroundColor:
        colors.primaryLight,
    },

    iconContainer: {
      width: 46,
      height: 46,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight:
        spacing.sm,
    },

    defaultIcon: {
      backgroundColor:
        colors.primaryLight,
    },

    dangerIcon: {
      backgroundColor:
        '#FEE2E2',
    },

    messageIcon: {
      backgroundColor:
        '#E0F2FE',
    },

    reviewIcon: {
      backgroundColor:
        '#FEF3C7',
    },

    iconText: {
      fontSize: 20,
    },

    notificationContent: {
      flex: 1,
      minWidth: 0,
    },

    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    notificationTitle: {
      flex: 1,
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '800',
    },

    unreadDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor:
        colors.primary,
      marginLeft: spacing.xs,
    },

    notificationMessage: {
      ...typography.caption,
      color: colors.textSecondary,
      lineHeight: 18,
      marginTop: 3,
    },

    notificationTime: {
      ...typography.caption,
      color: colors.textMuted,
      marginTop: 5,
    },

    arrow: {
      fontSize: 27,
      color: colors.textMuted,
      marginLeft: spacing.xs,
    },

    emptyContent: {
      flexGrow: 1,
      justifyContent:
        'center',
      alignItems: 'center',
      paddingHorizontal:
        spacing.xxl,
    },

    emptyContainer: {
      alignItems: 'center',
    },

    emptyIconContainer: {
      width: 76,
      height: 76,
      borderRadius: 26,
      backgroundColor:
        colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom:
        spacing.md,
    },

    emptyIcon: {
      fontSize: 32,
    },

    emptyTitle: {
      ...typography.h3,
      color: colors.text,
      textAlign: 'center',
    },

    emptyText: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: 21,
      marginTop: spacing.xs,
    },
  });

export default NotificationsScreen;