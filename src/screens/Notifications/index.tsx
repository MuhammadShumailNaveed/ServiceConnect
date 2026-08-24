import React, {
  useEffect,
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
  CompositeNavigationProp,
} from '@react-navigation/native';

import type {
  BottomTabNavigationProp,
} from '@react-navigation/bottom-tabs';

import {
  apiClient,
} from '../../api/client';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

import type {
  AppTabParamList,
  AppStackParamList,
} from '../../navigation/types';

type NavigationProp =
  CompositeNavigationProp<
    BottomTabNavigationProp<
      AppTabParamList,
      'Notifications'
    >,
    NativeStackNavigationProp<
      AppStackParamList
    >
  >;

type ApiNotification = {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  bookingId?: string;
  createdAt?: string;
};

const NotificationsScreen = () => {
  const navigation =
    useNavigation<NavigationProp>();

  const [
    notifications,
    setNotifications,
  ] = useState<ApiNotification[]>([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const loadNotifications =
    async () => {
      try {
        setLoading(true);

        const response =
          await apiClient.get(
            '/notifications',
          );

        const raw =
          Array.isArray(
            response?.data?.notifications,
          )
            ? response.data.notifications
            : Array.isArray(
                response?.data,
              )
              ? response.data
              : [];

        const mappedNotifications:
          ApiNotification[] =
          raw.map(
            (item: any) => ({
              id: String(
                item?.id,
              ),

              title:
                item?.title ??
                'Notification',

              message:
                item?.message ??
                item?.body ??
                item?.content ??
                '',

              type:
                item?.type ??
                'default',

              isRead: Boolean(
                item?.is_read ??
                  item?.isRead ??
                  item?.read ??
                  false,
              ),

              bookingId:
                item?.booking_id !=
                null
                  ? String(
                      item.booking_id,
                    )
                  : item?.bookingId !=
                      null
                    ? String(
                        item.bookingId,
                      )
                    : undefined,

              createdAt:
                item?.created_at ??
                item?.createdAt ??
                undefined,
            }),
          );

        setNotifications(
          mappedNotifications,
        );
      } catch (error) {
        console.error(
          '[NOTIFICATIONS] Failed to load notifications:',
          error,
        );

        setNotifications([]);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        setLoading(true);

        const response =
          await apiClient.get(
            '/notifications',
          );

        if (!mounted) {
          return;
        }

        const raw =
          Array.isArray(
            response?.data?.notifications,
          )
            ? response.data.notifications
            : Array.isArray(
                response?.data,
              )
              ? response.data
              : [];

        const mapped:
          ApiNotification[] =
          raw.map(
            (item: any) => ({
              id: String(
                item?.id,
              ),

              title:
                item?.title ??
                'Notification',

              message:
                item?.message ??
                item?.body ??
                item?.content ??
                '',

              type:
                item?.type ??
                'default',

              isRead: Boolean(
                item?.is_read ??
                  item?.isRead ??
                  item?.read ??
                  false,
              ),

              bookingId:
                item?.booking_id !=
                null
                  ? String(
                      item.booking_id,
                    )
                  : item?.bookingId !=
                      null
                    ? String(
                        item.bookingId,
                      )
                    : undefined,

              createdAt:
                item?.created_at ??
                item?.createdAt ??
                undefined,
            }),
          );

        setNotifications(mapped);
      } catch (error) {
        console.error(
          '[NOTIFICATIONS] Failed to load notifications:',
          error,
        );

        if (mounted) {
          setNotifications([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const unreadCount =
    useMemo(
      () =>
        notifications.filter(
          notification =>
            !notification.isRead,
        ).length,
      [notifications],
    );

  const getIcon = (
    type: string,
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

  const getIconStyle = (
    type: string,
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

  const formatNotificationTime = (
    createdAt?: string,
  ): string => {
    if (!createdAt) {
      return '';
    }

    const date =
      new Date(createdAt);

    if (
      Number.isNaN(
        date.getTime(),
      )
    ) {
      return '';
    }

    const now =
      new Date();

    const diffMs =
      now.getTime() -
      date.getTime();

    const diffMinutes =
      Math.floor(
        diffMs / 60000,
      );

    if (diffMinutes < 1) {
      return 'Just now';
    }

    if (diffMinutes < 60) {
      return `${diffMinutes} min ago`;
    }

    const diffHours =
      Math.floor(
        diffMinutes / 60,
      );

    if (diffHours < 24) {
      return `${diffHours} ${
        diffHours === 1
          ? 'hour'
          : 'hours'
      } ago`;
    }

    const diffDays =
      Math.floor(
        diffHours / 24,
      );

    if (diffDays < 7) {
      return `${diffDays} ${
        diffDays === 1
          ? 'day'
          : 'days'
      } ago`;
    }

    return date.toLocaleDateString();
  };

  const markAsRead = async (
    id: string,
  ) => {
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

    try {
      await apiClient.patch(
        `/notifications/${id}/read`,
      );
    } catch (error) {
      console.error(
        '[NOTIFICATIONS] Failed to mark notification as read:',
        error,
      );
    }
  };

  const markAllAsRead =
    async () => {
      if (unreadCount === 0) {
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

      try {
        await apiClient.patch(
          '/notifications/read_all',
        );
      } catch (error) {
        console.error(
          '[NOTIFICATIONS] Failed to mark all notifications as read:',
          error,
        );
      }
    };

  const handleNotificationPress =
    async (
      notification: ApiNotification,
    ) => {
      await markAsRead(
        notification.id,
      );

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
          'review' &&
        notification.bookingId
      ) {
        navigation.navigate(
          'ReviewBooking',
          {
            bookingId:
              notification.bookingId,
          },
        );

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

      {notifications.length >
        0 && (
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
        {loading ? (
          <View
            style={
              styles.emptyContainer
            }
          >
            <Text
              style={
                styles.emptyIcon
              }
            >
              🔔
            </Text>

            <Text
              style={
                styles.emptyTitle
              }
            >
              Loading notifications...
            </Text>
          </View>
        ) : notifications.length ===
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

                    {notification.createdAt && (
                      <Text
                        style={
                          styles.notificationTime
                        }
                      >
                        {formatNotificationTime(
                          notification.createdAt,
                        )}
                      </Text>
                    )}
                  </View>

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
      justifyContent: 'center',
      paddingHorizontal:
        spacing.xxl,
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