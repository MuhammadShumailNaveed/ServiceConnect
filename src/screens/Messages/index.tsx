import React, { useEffect, useRef, useState } from 'react';

import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useNavigation,
  useRoute,
} from '@react-navigation/native';

import type {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import type {
  RouteProp,
} from '@react-navigation/native';

import type {
  RootStackParamList,
} from '../../navigation/RootNavigator';

import { apiClient } from '../../api/client';
import { useGetBookingQuery } from '../../api/endpoints/bookingApi';
import { useGetProviderByIdQuery } from '../../api/endpoints/providerApi';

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
    'Messages'
  >;

type MessagesRouteProp =
  RouteProp<
    RootStackParamList,
    'Messages'
  >;

type LocalMessage = {
  id: string;
  senderName: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  isMine: boolean;
};

const MessagesScreen =
  () => {
    const navigation =
      useNavigation<NavigationProp>();

    const route =
      useRoute<MessagesRouteProp>();

    const {
      bookingId,
    } = route.params;

    const scrollViewRef =
      useRef<ScrollView>(null);

    const { data: apiBooking, isLoading: bookingLoading } =
      useGetBookingQuery(bookingId);

    const { data: providerData } =
      useGetProviderByIdQuery(
        apiBooking?.provider_id ? String(apiBooking.provider_id) : '',
        { skip: !apiBooking?.provider_id },
      );

    const booking: any = apiBooking
      ? {
          ...apiBooking,
          provider: {
            name: providerData?.name ?? `Provider #${apiBooking.provider_id}`,
          },
          service: {
            name: `Service #${apiBooking.service_category_id}`,
          },
          date: apiBooking.scheduled_at
            ? new Date(apiBooking.scheduled_at).toLocaleDateString()
            : 'Not scheduled',
          time: apiBooking.scheduled_at
            ? new Date(apiBooking.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : 'Not scheduled',
        }
      : undefined;

    const [messageText, setMessageText] =
      useState('');

    const [messages, setMessages] =
      useState<LocalMessage[]>([]);

    useEffect(() => {
      let mounted = true;
      apiClient.get(`/bookings/${bookingId}/messages`)
        .then(response => {
          if (!mounted) return;
          const raw = Array.isArray(response?.data?.messages)
            ? response.data.messages
            : Array.isArray(response?.data)
              ? response.data
              : [];
          setMessages(raw.map((message: any) => ({
            id: String(message?.id ?? Date.now()),
            senderName: message?.sender?.name ?? message?.sender_name ?? 'User',
            message: message?.content ?? message?.message ?? '',
            timestamp: message?.created_at ?? message?.createdAt ?? '',
            isRead: Boolean(message?.is_read ?? message?.isRead ?? false),
            isMine: Boolean(message?.is_mine ?? message?.isMine ?? false),
          })));
        })
        .catch(() => { if (mounted) setMessages([]); });
      return () => { mounted = false; };
    }, [bookingId]);

    if (!booking) {
      return (
        <SafeAreaView
          style={styles.container}
        >
          <View
            style={
              styles.notFoundContainer
            }
          >
            <Text
              style={
                styles.notFoundIcon
              }
            >
              💬
            </Text>

            <Text
              style={
                styles.notFoundTitle
              }
            >
              Conversation Not Found
            </Text>

            <Text
              style={
                styles.notFoundText
              }
            >
              We couldn't find the
              conversation for this
              booking.
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                navigation.goBack()
              }
              style={
                styles.backButtonLarge
              }
            >
              <Text
                style={
                  styles.backButtonText
                }
              >
                Go Back
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      );
    }

    /*
     * --------------------------------------------------
     * MESSAGE PERMISSION
     * --------------------------------------------------
     *
     * According to the assignment, messages can only
     * be sent after the booking has been accepted.
     *
     * We allow:
     *
     * accepted
     * confirmed
     * in_progress
     * completed
     *
     * for the frontend demonstration.
     */
    const canMessage =
      booking.status ===
        'accepted' ||
      booking.status ===
        'confirmed' ||
      booking.status ===
        'in_progress' ||
      booking.status ===
        'completed';

    const handleSend =
      () => {
        const trimmed =
          messageText.trim();

        if (!trimmed) {
          return;
        }

        if (!canMessage) {
          return;
        }

        apiClient.post(
          `/bookings/${bookingId}/messages`,
          { message: { content: trimmed } },
        ).then(response => {
          const sent = response?.data?.message ?? response?.data;
          setMessages(previous => [...previous, {
            id: String(sent?.id ?? `local-${Date.now()}`),
            senderName: 'You',
            message: sent?.content ?? trimmed,
            timestamp: sent?.created_at ?? sent?.createdAt ?? 'Just now',
            isRead: true,
            isMine: true,
          }]);
          setMessageText('');
          requestAnimationFrame(() => scrollViewRef.current?.scrollToEnd({ animated: true }));
        }).catch(() => {});

        requestAnimationFrame(
          () => {
            scrollViewRef.current?.scrollToEnd(
              {
                animated: true,
              },
            );
          },
        );
      };

    const handleInputFocus =
      () => {
        setTimeout(() => {
          scrollViewRef.current?.scrollToEnd(
            {
              animated: true,
            },
          );
        }, 150);
      };

    return (
      <SafeAreaView
        style={styles.container}
      >
        <KeyboardAvoidingView
          style={
            styles.keyboardContainer
          }
          behavior={
            Platform.OS === 'ios'
              ? 'padding'
              : undefined
          }
          keyboardVerticalOffset={
            Platform.OS === 'ios'
              ? 8
              : 0
          }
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
                style={
                  styles.backIcon
                }
              >
                ‹
              </Text>
            </TouchableOpacity>

            <View
              style={
                styles.headerProvider
              }
            >
              <View
                style={
                  styles.providerAvatar
                }
              >
                <Text
                  style={
                    styles.providerAvatarText
                  }
                >
                  {booking.provider.name
                    .charAt(0)
                    .toUpperCase()}
                </Text>
              </View>

              <View
                style={
                  styles.providerHeaderInfo
                }
              >
                <Text
                  style={
                    styles.providerName
                  }
                  numberOfLines={1}
                >
                  {
                    booking.provider
                      .name
                  }
                </Text>

                <Text
                  style={
                    styles.bookingReference
                  }
                >
                  Booking #
                  {
                    booking.id
                  }
                </Text>
              </View>
            </View>

            <View
              style={
                styles.headerButton
              }
            />
          </View>

          {/* BOOKING INFO */}

          <View
            style={
              styles.bookingInfo
            }
          >
            <View
              style={
                styles.bookingInfoIcon
              }
            >
              <Text
                style={
                  styles.bookingInfoIconText
                }
              >
                🔧
              </Text>
            </View>

            <View
              style={
                styles.bookingInfoContent
              }
            >
              <Text
                style={
                  styles.bookingService
                }
              >
                {
                  booking.service
                    .name
                }
              </Text>

              <Text
                style={
                  styles.bookingDate
                }
              >
                {booking.date} •{' '}
                {booking.time}
              </Text>
            </View>
          </View>

          {/* STATUS NOTICE */}

          {!canMessage && (
            <View
              style={
                styles.disabledNotice
              }
            >
              <Text
                style={
                  styles.disabledNoticeIcon
                }
              >
                🔒
              </Text>

              <Text
                style={
                  styles.disabledNoticeText
                }
              >
                Messaging will become
                available after the
                booking is accepted.
              </Text>
            </View>
          )}

          {/* MESSAGES */}

          <ScrollView
            ref={
              scrollViewRef
            }
            style={
              styles.messagesContainer
            }
            contentContainerStyle={
              styles.messagesContent
            }
            showsVerticalScrollIndicator={
              false
            }
            keyboardShouldPersistTaps="handled"
          >
            {messages.length ===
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
                    💬
                  </Text>
                </View>

                <Text
                  style={
                    styles.emptyTitle
                  }
                >
                  Start a conversation
                </Text>

                <Text
                  style={
                    styles.emptyText
                  }
                >
                  Send a message to your
                  service provider about
                  this booking.
                </Text>
              </View>
            ) : (
              <>
                <View
                  style={
                    styles.dateSeparator
                  }
                >
                  <View
                    style={
                      styles.dateLine
                    }
                  />

                  <Text
                    style={
                      styles.dateText
                    }
                  >
                    Today
                  </Text>

                  <View
                    style={
                      styles.dateLine
                    }
                  />
                </View>

                {messages.map(
                  message => {
                    const mine =
                      message.isMine;

                    return (
                      <View
                        key={
                          message.id
                        }
                        style={[
                          styles.messageRow,
                          mine
                            ? styles.messageRowMine
                            : styles.messageRowOther,
                        ]}
                      >
                        {!mine && (
                          <View
                            style={
                              styles.smallAvatar
                            }
                          >
                            <Text
                              style={
                                styles.smallAvatarText
                              }
                            >
                              {booking.provider.name
                                .charAt(
                                  0,
                                )
                                .toUpperCase()}
                            </Text>
                          </View>
                        )}

                        <View
                          style={[
                            styles.messageColumn,
                            mine
                              ? styles.messageColumnMine
                              : styles.messageColumnOther,
                          ]}
                        >
                          {!mine && (
                            <Text
                              style={
                                styles.senderName
                              }
                            >
                              {
                                message.senderName
                              }
                            </Text>
                          )}

                          <View
                            style={[
                              styles.bubble,
                              mine
                                ? styles.myBubble
                                : styles.providerBubble,
                            ]}
                          >
                            <Text
                              style={[
                                styles.messageText,
                                mine
                                  ? styles.myMessageText
                                  : styles.providerMessageText,
                              ]}
                            >
                              {
                                message.message
                              }
                            </Text>
                          </View>

                          <View
                            style={[
                              styles.messageMeta,
                              mine
                                ? styles.messageMetaMine
                                : styles.messageMetaOther,
                            ]}
                          >
                            <Text
                              style={
                                styles.timestamp
                              }
                            >
                              {
                                message.timestamp
                              }
                            </Text>

                            {mine && (
                              <Text
                                style={
                                  styles.readStatus
                                }
                              >
                                ✓✓
                              </Text>
                            )}
                          </View>
                        </View>
                      </View>
                    );
                  },
                )}
              </>
            )}
          </ScrollView>

          {/* INPUT */}

          <View
            style={
              styles.inputArea
            }
          >
            <View
              style={
                styles.inputContainer
              }
            >
              <TextInput
                value={
                  messageText
                }
                onChangeText={
                  setMessageText
                }
                onFocus={
                  handleInputFocus
                }
                placeholder={
                  canMessage
                    ? 'Write a message...'
                    : 'Messaging unavailable'
                }
                placeholderTextColor={
                  colors.textMuted
                }
                editable={
                  canMessage
                }
                multiline
                maxLength={1000}
                style={
                  styles.input
                }
              />

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={
                  handleSend
                }
                disabled={
                  !canMessage ||
                  !messageText.trim()
                }
                style={[
                  styles.sendButton,
                  (
                    !canMessage ||
                    !messageText.trim()
                  ) &&
                    styles.sendButtonDisabled,
                ]}
              >
                <Text
                  style={
                    styles.sendIcon
                  }
                >
                  ↑
                </Text>
              </TouchableOpacity>
            </View>

            <Text
              style={
                styles.inputHint
              }
            >
              Messages are associated
              with this booking.
            </Text>
          </View>
        </KeyboardAvoidingView>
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

    keyboardContainer: {
      flex: 1,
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

    headerProvider: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal:
        spacing.sm,
    },

    providerAvatar: {
      width: 42,
      height: 42,
      borderRadius: 21,
      backgroundColor:
        colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
    },

    providerAvatarText: {
      fontSize: 17,
      fontWeight: '800',
      color: colors.primary,
    },

    providerHeaderInfo: {
      flex: 1,
      marginLeft:
        spacing.sm,
    },

    providerName: {
      ...typography.bodyMedium,
      color: colors.text,
      fontWeight: '800',
    },

    bookingReference: {
      ...typography.caption,
      color: colors.textMuted,
      marginTop: 2,
    },

    bookingInfo: {
      backgroundColor:
        colors.surface,
      borderBottomWidth: 1,
      borderBottomColor:
        colors.border,
      paddingHorizontal:
        spacing.lg,
      paddingVertical:
        spacing.sm,
      flexDirection: 'row',
      alignItems: 'center',
    },

    bookingInfoIcon: {
      width: 38,
      height: 38,
      borderRadius: 11,
      backgroundColor:
        colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight:
        spacing.sm,
    },

    bookingInfoIconText: {
      fontSize: 17,
    },

    bookingInfoContent: {
      flex: 1,
    },

    bookingService: {
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '800',
    },

    bookingDate: {
      ...typography.caption,
      color: colors.textMuted,
      marginTop: 2,
    },

    disabledNotice: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor:
        '#FFF7ED',
      borderBottomWidth: 1,
      borderBottomColor:
        '#FED7AA',
      paddingHorizontal:
        spacing.lg,
      paddingVertical:
        spacing.sm,
    },

    disabledNoticeIcon: {
      fontSize: 15,
      marginRight: spacing.sm,
    },

    disabledNoticeText: {
      flex: 1,
      ...typography.caption,
      color: '#9A3412',
      lineHeight: 17,
    },

    messagesContainer: {
      flex: 1,
    },

    messagesContent: {
      paddingHorizontal:
        spacing.lg,
      paddingTop:
        spacing.md,
      paddingBottom:
        spacing.xl,
      flexGrow: 1,
    },

    dateSeparator: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical:
        spacing.md,
    },

    dateLine: {
      flex: 1,
      height: 1,
      backgroundColor:
        colors.border,
    },

    dateText: {
      ...typography.caption,
      color: colors.textMuted,
      marginHorizontal:
        spacing.sm,
    },

    messageRow: {
      flexDirection: 'row',
      marginBottom:
        spacing.md,
    },

    messageRowMine: {
      justifyContent:
        'flex-end',
    },

    messageRowOther: {
      justifyContent:
        'flex-start',
    },

    smallAvatar: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor:
        colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: spacing.sm,
      marginTop: 18,
    },

    smallAvatarText: {
      fontSize: 12,
      fontWeight: '800',
      color: colors.primary,
    },

    messageColumn: {
      maxWidth: '78%',
    },

    messageColumnMine: {
      alignItems: 'flex-end',
    },

    messageColumnOther: {
      alignItems: 'flex-start',
    },

    senderName: {
      ...typography.caption,
      color: colors.textSecondary,
      fontWeight: '700',
      marginBottom: 4,
      marginLeft: 3,
    },

    bubble: {
      paddingHorizontal:
        spacing.md,
      paddingVertical:
        spacing.sm,
      borderRadius: 17,
    },

    myBubble: {
      backgroundColor:
        colors.primary,
      borderBottomRightRadius: 5,
    },

    providerBubble: {
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderBottomLeftRadius: 5,
    },

    messageText: {
      ...typography.bodySmall,
      lineHeight: 20,
    },

    myMessageText: {
      color: colors.white,
    },

    providerMessageText: {
      color: colors.text,
    },

    messageMeta: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },

    messageMetaMine: {
      justifyContent: 'flex-end',
    },

    messageMetaOther: {
      justifyContent: 'flex-start',
    },

    timestamp: {
      ...typography.caption,
      color: colors.textMuted,
    },

    readStatus: {
      fontSize: 11,
      color: colors.primary,
      fontWeight: '800',
      marginLeft: 4,
    },

    emptyContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal:
        spacing.xxl,
      minHeight: 380,
    },

    emptyIconContainer: {
      width: 72,
      height: 72,
      borderRadius: 24,
      backgroundColor:
        colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom:
        spacing.md,
    },

    emptyIcon: {
      fontSize: 30,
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
      lineHeight: 20,
      marginTop: spacing.xs,
    },

    inputArea: {
      backgroundColor:
        colors.surface,
      borderTopWidth: 1,
      borderTopColor:
        colors.border,
      paddingHorizontal:
        spacing.md,
      paddingTop:
        spacing.sm,
      paddingBottom:
        Platform.OS === 'ios'
          ? spacing.sm
          : spacing.xs,
    },

    inputContainer: {
      minHeight: 48,
      maxHeight: 120,
      borderRadius: 16,
      borderWidth: 1,
      borderColor:
        colors.border,
      backgroundColor:
        colors.background,
      flexDirection: 'row',
      alignItems: 'flex-end',
      paddingLeft:
        spacing.md,
      paddingRight: 5,
    },

    input: {
      flex: 1,
      minHeight: 42,
      maxHeight: 105,
      color: colors.text,
      fontSize: 15,
      paddingTop: 10,
      paddingBottom: 10,
      paddingRight:
        spacing.sm,
    },

    sendButton: {
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor:
        colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 4,
    },

    sendButtonDisabled: {
      opacity: 0.4,
    },

    sendIcon: {
      color: colors.white,
      fontSize: 22,
      fontWeight: '800',
      lineHeight: 24,
    },

    inputHint: {
      ...typography.caption,
      color: colors.textMuted,
      textAlign: 'center',
      marginTop: 4,
    },

    notFoundContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal:
        spacing.xxl,
    },

    notFoundIcon: {
      fontSize: 46,
      marginBottom: spacing.md,
    },

    notFoundTitle: {
      ...typography.h3,
      color: colors.text,
      textAlign: 'center',
    },

    notFoundText: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: 20,
      marginTop: spacing.xs,
    },

    backButtonLarge: {
      height: 46,
      borderRadius: 13,
      backgroundColor:
        colors.primary,
      paddingHorizontal:
        spacing.xxl,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop:
        spacing.xl,
    },

    backButtonText: {
      ...typography.button,
      color: colors.white,
    },
  });

export default MessagesScreen;