import React, {
  useMemo,
} from 'react';

import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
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
} from '../../navigation/types';

import {
  mockBookings,
} from '../../mocks/booking.mock';

import {
  BookingAttachment,
  BookingDetails as BookingDetailsType,
} from '../../types/bookings';

import BookingStatusBadge from '../../components/BookingStatusBadge';

import BookingStatusTimeline from '../../components/BookingStatusTimeline';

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
    'BookingDetails'
  >;

type BookingDetailsRouteProp =
  RouteProp<
    RootStackParamList,
    'BookingDetails'
  >;

const BookingDetailsScreen =
  () => {
    const navigation =
      useNavigation<NavigationProp>();

    const route =
      useRoute<BookingDetailsRouteProp>();

    const {
      bookingId,
    } = route.params;

    /*
     * --------------------------------------------------
     * FIND BOOKING
     * --------------------------------------------------
     *
     * Backend integration will eventually replace
     * this with GET /bookings/:id.
     *
     * For now the screen is fully functional with
     * the existing local mock data.
     */

    const booking =
      useMemo<BookingDetailsType | undefined>(
        () =>
          mockBookings.find(
            item =>
              item.id ===
              bookingId,
          ),
        [bookingId],
      );

    /*
     * --------------------------------------------------
     * NOT FOUND
     * --------------------------------------------------
     */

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
              📋
            </Text>

            <Text
              style={
                styles.notFoundTitle
              }
            >
              Booking Not Found
            </Text>

            <Text
              style={
                styles.notFoundText
              }
            >
              We couldn't find the
              booking you're looking for.
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                navigation.goBack()
              }
              style={
                styles.backHomeButton
              }
            >
              <Text
                style={
                  styles.backHomeText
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
     * ACTIONS
     * --------------------------------------------------
     */

    const handleMessageProvider =
      () => {
        if (
          booking.status ===
            'pending' ||
          booking.status ===
            'rejected' ||
          booking.status ===
            'cancelled'
        ) {
          Alert.alert(
            'Messaging Unavailable',
            'Messaging becomes available after the booking has been accepted.',
          );

          return;
        }

        navigation.navigate(
          'Messages',
          {
            bookingId:
              booking.id,
          },
        );
      };

    const handleReview =
      () => {
        if (
          booking.status !==
          'completed'
        ) {
          return;
        }

        navigation.navigate(
          'ReviewBooking',
          {
            bookingId:
              booking.id,
          },
        );
      };

    /*
     * --------------------------------------------------
     * ATTACHMENT RENDERING
     * --------------------------------------------------
     */

    const renderAttachment =
      (
        attachment: BookingAttachment,
      ) => {
        const imageUri =
          attachment.uri ||
          attachment.url;

        const fileName =
          attachment.fileName ||
          attachment.name ||
          'Attachment';

        const isImage =
          Boolean(
            imageUri &&
              (
                attachment.type?.startsWith(
                  'image/',
                ) ||
                /\.(jpg|jpeg|png|webp)$/i.test(
                  fileName,
                )
              ),
          );

        return (
          <View
            key={
              attachment.id
            }
            style={
              styles.attachmentCard
            }
          >
            {isImage &&
            imageUri ? (
              <Image
                source={{
                  uri: imageUri,
                }}
                style={
                  styles.attachmentImage
                }
              />
            ) : (
              <View
                style={
                  styles.fileIconContainer
                }
              >
                <Text
                  style={
                    styles.fileIcon
                  }
                >
                  📎
                </Text>
              </View>
            )}

            <View
              style={
                styles.attachmentInfo
              }
            >
              <Text
                style={
                  styles.attachmentName
                }
                numberOfLines={1}
              >
                {fileName}
              </Text>

              <Text
                style={
                  styles.attachmentType
                }
              >
                {attachment.type ||
                  'File attachment'}
              </Text>
            </View>
          </View>
        );
      };

    /*
     * --------------------------------------------------
     * SCREEN
     * --------------------------------------------------
     */

    return (
      <SafeAreaView
        style={styles.container}
      >
        {/* Header */}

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

          <Text
            style={
              styles.headerTitle
            }
          >
            Booking Details
          </Text>

          <View
            style={
              styles.headerButton
            }
          />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={
            false
          }
          contentContainerStyle={
            styles.content
          }
        >
          {/* Booking ID / Status */}

          <View
            style={
              styles.bookingHeader
            }
          >
            <View
              style={
                styles.bookingHeaderLeft
              }
            >
              <Text
                style={
                  styles.bookingLabel
                }
              >
                BOOKING
              </Text>

              <Text
                style={
                  styles.bookingId
                }
              >
                {booking.id}
              </Text>
            </View>

            <BookingStatusBadge
              status={
                booking.status
              }
            />
          </View>

          {/* Provider */}

          <View
            style={
              styles.sectionCard
            }
          >
            <Text
              style={
                styles.sectionTitle
              }
            >
              Provider
            </Text>

            <View
              style={
                styles.providerRow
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
                  styles.providerInfo
                }
              >
                <Text
                  style={
                    styles.providerName
                  }
                >
                  {
                    booking.provider
                      .name
                  }
                </Text>

                <View
                  style={
                    styles.ratingRow
                  }
                >
                  <Text
                    style={
                      styles.star
                    }
                  >
                    ★
                  </Text>

                  <Text
                    style={
                      styles.ratingText
                    }
                  >
                    {
                      booking.provider
                        .rating
                    }
                  </Text>

                  <Text
                    style={
                      styles.reviewText
                    }
                  >
                    (
                    {
                      booking.provider
                        .reviewCount
                    }{' '}
                    reviews)
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={
                handleMessageProvider
              }
              style={
                styles.messageButton
              }
            >
              <Text
                style={
                  styles.messageIcon
                }
              >
                💬
              </Text>

              <Text
                style={
                  styles.messageButtonText
                }
              >
                Message Provider
              </Text>
            </TouchableOpacity>
          </View>

          {/* Service */}

          <View
            style={
              styles.sectionCard
            }
          >
            <Text
              style={
                styles.sectionTitle
              }
            >
              Service
            </Text>

            <View
              style={
                styles.serviceRow
              }
            >
              <View
                style={
                  styles.serviceIconContainer
                }
              >
                <Text
                  style={
                    styles.serviceIcon
                  }
                >
                  🔧
                </Text>
              </View>

              <View
                style={
                  styles.serviceInfo
                }
              >
                <Text
                  style={
                    styles.serviceName
                  }
                >
                  {
                    booking.service
                      .name
                  }
                </Text>

                <Text
                  style={
                    styles.serviceDescription
                  }
                  numberOfLines={2}
                >
                  {
                    booking.service
                      .description
                  }
                </Text>

                <Text
                  style={
                    styles.duration
                  }
                >
                  {
                    booking.service
                      .durationMinutes
                  }{' '}
                  minutes
                </Text>
              </View>
            </View>
          </View>

          {/* Schedule */}

          <View
            style={
              styles.sectionCard
            }
          >
            <Text
              style={
                styles.sectionTitle
              }
            >
              Schedule
            </Text>

            <View
              style={
                styles.infoRow
              }
            >
              <View
                style={
                  styles.infoIconContainer
                }
              >
                <Text
                  style={
                    styles.infoIcon
                  }
                >
                  📅
                </Text>
              </View>

              <View
                style={
                  styles.infoContent
                }
              >
                <Text
                  style={
                    styles.infoLabel
                  }
                >
                  Date
                </Text>

                <Text
                  style={
                    styles.infoValue
                  }
                >
                  {booking.date}
                </Text>
              </View>
            </View>

            <View
              style={
                styles.infoRow
              }
            >
              <View
                style={
                  styles.infoIconContainer
                }
              >
                <Text
                  style={
                    styles.infoIcon
                  }
                >
                  🕐
                </Text>
              </View>

              <View
                style={
                  styles.infoContent
                }
              >
                <Text
                  style={
                    styles.infoLabel
                  }
                >
                  Time
                </Text>

                <Text
                  style={
                    styles.infoValue
                  }
                >
                  {booking.time}
                </Text>
              </View>
            </View>
          </View>

          {/* Address */}

          <View
            style={
              styles.sectionCard
            }
          >
            <Text
              style={
                styles.sectionTitle
              }
            >
              Service Location
            </Text>

            <View
              style={
                styles.locationRow
              }
            >
              <View
                style={
                  styles.locationIconContainer
                }
              >
                <Text
                  style={
                    styles.locationIcon
                  }
                >
                  📍
                </Text>
              </View>

              <View
                style={
                  styles.locationContent
                }
              >
                <Text
                  style={
                    styles.locationAddress
                  }
                >
                  {
                    booking.location
                      .address
                  }
                </Text>

                <Text
                  style={
                    styles.locationCity
                  }
                >
                  {
                    booking.location
                      .city
                  }
                </Text>
              </View>
            </View>
          </View>

          {/* Problem Details */}

          {booking.notes ? (
            <View
              style={
                styles.sectionCard
              }
            >
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Problem Details
              </Text>

              <Text
                style={
                  styles.notes
                }
              >
                {booking.notes}
              </Text>
            </View>
          ) : null}

          {/* Price */}

          <View
            style={
              styles.sectionCard
            }
          >
            <Text
              style={
                styles.sectionTitle
              }
            >
              Payment Summary
            </Text>

            <View
              style={
                styles.priceRow
              }
            >
              <Text
                style={
                  styles.priceLabel
                }
              >
                Service
              </Text>

              <Text
                style={
                  styles.priceValue
                }
              >
                $
                {
                  booking.service
                    .price
                }
              </Text>
            </View>

            <View
              style={
                styles.divider
              }
            />

            <View
              style={
                styles.priceRow
              }
            >
              <Text
                style={
                  styles.totalLabel
                }
              >
                Total
              </Text>

              <Text
                style={
                  styles.totalValue
                }
              >
                ${booking.amount}
              </Text>
            </View>
          </View>

          {/* Status Timeline */}

          <View
            style={
              styles.sectionCard
            }
          >
            <Text
              style={
                styles.sectionTitle
              }
            >
              Booking Status
            </Text>

            <BookingStatusTimeline
              items={
                booking.statusHistory
              }
            />
          </View>

          {/* Messages */}

          <View
            style={
              styles.sectionCard
            }
          >
            <View
              style={
                styles.sectionHeaderRow
              }
            >
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Messages
              </Text>

              {booking.messages
                .length > 0 && (
                <Text
                  style={
                    styles.countBadge
                  }
                >
                  {
                    booking.messages
                      .length
                  }
                </Text>
              )}
            </View>

            {booking.messages
              .length === 0 ? (
              <View
                style={
                  styles.emptySection
                }
              >
                <Text
                  style={
                    styles.emptySectionIcon
                  }
                >
                  💬
                </Text>

                <Text
                  style={
                    styles.emptySectionText
                  }
                >
                  No messages yet.
                </Text>
              </View>
            ) : (
              booking.messages.map(
                message => (
                  <View
                    key={
                      message.id
                    }
                    style={
                      styles.messageCard
                    }
                  >
                    <View
                      style={
                        styles.messageHeader
                      }
                    >
                      <Text
                        style={
                          styles.senderName
                        }
                      >
                        {
                          message.senderName
                        }
                      </Text>

                      <Text
                        style={
                          styles.messageTime
                        }
                      >
                        {
                          message.timestamp
                        }
                      </Text>
                    </View>

                    <Text
                      style={
                        styles.messageText
                      }
                    >
                      {
                        message.message
                      }
                    </Text>

                    {!message.isRead && (
                      <View
                        style={
                          styles.unreadIndicator
                        }
                      >
                        <Text
                          style={
                            styles.unreadText
                          }
                        >
                          Unread
                        </Text>
                      </View>
                    )}
                  </View>
                ),
              )
            )}

            {booking.messages
              .length > 0 && (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={
                  handleMessageProvider
                }
                style={
                  styles.viewMessagesButton
                }
              >
                <Text
                  style={
                    styles.viewMessagesText
                  }
                >
                  View Messages
                </Text>

                <Text
                  style={
                    styles.viewMessagesArrow
                  }
                >
                  →
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Uploaded Files */}

          <View
            style={
              styles.sectionCard
            }
          >
            <View
              style={
                styles.sectionHeaderRow
              }
            >
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Uploaded Files
              </Text>

              {booking.attachments
                .length > 0 && (
                <Text
                  style={
                    styles.countBadge
                  }
                >
                  {
                    booking.attachments
                      .length
                  }
                </Text>
              )}
            </View>

            {booking.attachments
              .length === 0 ? (
              <View
                style={
                  styles.emptySection
                }
              >
                <Text
                  style={
                    styles.emptySectionIcon
                  }
                >
                  📎
                </Text>

                <Text
                  style={
                    styles.emptySectionText
                  }
                >
                  No files uploaded.
                </Text>
              </View>
            ) : (
              <View>
                {booking.attachments.map(
                  renderAttachment,
                )}
              </View>
            )}
          </View>

          {/* Review Provider */}

          {booking.status ===
          'completed' ? (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={
                handleReview
              }
              style={
                styles.reviewButton
              }
            >
              <Text
                style={
                  styles.reviewButtonIcon
                }
              >
                ★
              </Text>

              <View
                style={
                  styles.reviewButtonContent
                }
              >
                <Text
                  style={
                    styles.reviewButtonTitle
                  }
                >
                  Review Provider
                </Text>

                <Text
                  style={
                    styles.reviewButtonSubtitle
                  }
                >
                  Share your experience
                </Text>
              </View>

              <Text
                style={
                  styles.reviewButtonArrow
                }
              >
                ›
              </Text>
            </TouchableOpacity>
          ) : null}

          {/* Booking Created */}

          <Text
            style={
              styles.createdAt
            }
          >
            Booking created{' '}
            {booking.createdAt}
          </Text>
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
      height: 58,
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
        spacing.md,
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

    headerTitle: {
      ...typography.bodyMedium,
      fontWeight: '700',
      color: colors.text,
    },

    content: {
      padding: spacing.lg,
      paddingBottom:
        spacing.huge,
    },

    bookingHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
      marginBottom:
        spacing.lg,
    },

    bookingHeaderLeft: {
      flex: 1,
    },

    bookingLabel: {
      ...typography.caption,
      color: colors.textMuted,
      fontWeight: '700',
      letterSpacing: 1,
    },

    bookingId: {
      ...typography.h3,
      color: colors.text,
      marginTop: 2,
    },

    sectionCard: {
      backgroundColor:
        colors.surface,
      borderRadius: 18,
      borderWidth: 1,
      borderColor:
        colors.border,
      padding: spacing.lg,
      marginBottom:
        spacing.md,
    },

    sectionHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
    },

    sectionTitle: {
      ...typography.bodyMedium,
      color: colors.text,
      fontWeight: '800',
      marginBottom:
        spacing.md,
    },

    countBadge: {
      minWidth: 24,
      height: 24,
      paddingHorizontal: 7,
      borderRadius: 12,
      backgroundColor:
        colors.primaryLight,
      color: colors.primary,
      textAlign: 'center',
      textAlignVertical: 'center',
      fontSize: 12,
      fontWeight: '800',
      marginBottom:
        spacing.md,
    },

    providerRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    providerAvatar: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor:
        colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight:
        spacing.md,
    },

    providerAvatarText: {
      fontSize: 22,
      fontWeight: '800',
      color: colors.primary,
    },

    providerInfo: {
      flex: 1,
    },

    providerName: {
      ...typography.bodyMedium,
      color: colors.text,
      fontWeight: '800',
    },

    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },

    star: {
      color: '#F59E0B',
      fontSize: 15,
      marginRight: 3,
    },

    ratingText: {
      ...typography.caption,
      color: colors.text,
      fontWeight: '700',
    },

    reviewText: {
      ...typography.caption,
      color: colors.textMuted,
      marginLeft: 4,
    },

    messageButton: {
      height: 44,
      borderRadius: 12,
      borderWidth: 1,
      borderColor:
        colors.primary,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop:
        spacing.lg,
    },

    messageIcon: {
      fontSize: 16,
      marginRight: spacing.xs,
    },

    messageButtonText: {
      ...typography.bodySmall,
      color: colors.primary,
      fontWeight: '700',
    },

    serviceRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },

    serviceIconContainer: {
      width: 48,
      height: 48,
      borderRadius: 14,
      backgroundColor:
        colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight:
        spacing.md,
    },

    serviceIcon: {
      fontSize: 22,
    },

    serviceInfo: {
      flex: 1,
    },

    serviceName: {
      ...typography.bodyMedium,
      color: colors.text,
      fontWeight: '800',
    },

    serviceDescription: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      marginTop: 4,
      lineHeight: 19,
    },

    duration: {
      ...typography.caption,
      color: colors.textMuted,
      marginTop: spacing.sm,
    },

    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom:
        spacing.md,
    },

    infoIconContainer: {
      width: 42,
      height: 42,
      borderRadius: 12,
      backgroundColor:
        colors.background,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight:
        spacing.md,
    },

    infoIcon: {
      fontSize: 18,
    },

    infoContent: {
      flex: 1,
    },

    infoLabel: {
      ...typography.caption,
      color: colors.textMuted,
    },

    infoValue: {
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '700',
      marginTop: 2,
    },

    locationRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    locationIconContainer: {
      width: 44,
      height: 44,
      borderRadius: 13,
      backgroundColor:
        colors.infoLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight:
        spacing.md,
    },

    locationIcon: {
      fontSize: 19,
    },

    locationContent: {
      flex: 1,
    },

    locationAddress: {
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '700',
    },

    locationCity: {
      ...typography.caption,
      color: colors.textSecondary,
      marginTop: 3,
    },

    notes: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      lineHeight: 21,
    },

    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
    },

    priceLabel: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },

    priceValue: {
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '700',
    },

    divider: {
      height: 1,
      backgroundColor:
        colors.divider,
      marginVertical:
        spacing.md,
    },

    totalLabel: {
      ...typography.bodyMedium,
      color: colors.text,
      fontWeight: '800',
    },

    totalValue: {
      ...typography.h3,
      color: colors.primary,
      fontWeight: '800',
    },

    emptySection: {
      alignItems: 'center',
      paddingVertical:
        spacing.lg,
    },

    emptySectionIcon: {
      fontSize: 26,
      marginBottom:
        spacing.xs,
    },

    emptySectionText: {
      ...typography.bodySmall,
      color: colors.textMuted,
    },

    messageCard: {
      backgroundColor:
        colors.background,
      borderRadius: 13,
      padding: spacing.md,
      marginBottom:
        spacing.sm,
    },

    messageHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
    },

    senderName: {
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '800',
      flex: 1,
    },

    messageTime: {
      ...typography.caption,
      color: colors.textMuted,
      marginLeft:
        spacing.sm,
    },

    messageText: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      lineHeight: 20,
      marginTop:
        spacing.xs,
    },

    unreadIndicator: {
      alignSelf: 'flex-start',
      marginTop:
        spacing.sm,
      backgroundColor:
        colors.primaryLight,
      borderRadius: 999,
      paddingHorizontal:
        spacing.sm,
      paddingVertical: 2,
    },

    unreadText: {
      ...typography.caption,
      color: colors.primary,
      fontWeight: '700',
    },

    viewMessagesButton: {
      height: 42,
      borderRadius: 12,
      backgroundColor:
        colors.primaryLight,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop:
        spacing.sm,
    },

    viewMessagesText: {
      ...typography.bodySmall,
      color: colors.primary,
      fontWeight: '800',
    },

    viewMessagesArrow: {
      color: colors.primary,
      fontSize: 18,
      marginLeft:
        spacing.sm,
    },

    attachmentCard: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 13,
      padding: spacing.sm,
      marginBottom:
        spacing.sm,
    },

    attachmentImage: {
      width: 58,
      height: 58,
      borderRadius: 10,
      backgroundColor:
        colors.background,
    },

    fileIconContainer: {
      width: 58,
      height: 58,
      borderRadius: 10,
      backgroundColor:
        colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
    },

    fileIcon: {
      fontSize: 23,
    },

    attachmentInfo: {
      flex: 1,
      marginLeft:
        spacing.md,
    },

    attachmentName: {
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '700',
    },

    attachmentType: {
      ...typography.caption,
      color: colors.textMuted,
      marginTop: 3,
    },

    /*
     * --------------------------------------------------
     * REVIEW BUTTON
     * --------------------------------------------------
     */

    reviewButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.primary,
      borderRadius: 16,
      padding: spacing.md,
      marginTop:
        spacing.md,
    },

    reviewButtonIcon: {
      fontSize: 27,
      color: colors.primary,
      marginRight:
        spacing.md,
    },

    reviewButtonContent: {
      flex: 1,
    },

    reviewButtonTitle: {
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '800',
    },

    reviewButtonSubtitle: {
      ...typography.caption,
      color: colors.textSecondary,
      marginTop: 2,
    },

    reviewButtonArrow: {
      fontSize: 28,
      color: colors.primary,
    },

    createdAt: {
      ...typography.caption,
      color: colors.textMuted,
      textAlign: 'center',
      marginTop:
        spacing.sm,
    },

    notFoundContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing.xxl,
    },

    notFoundIcon: {
      fontSize: 48,
      marginBottom:
        spacing.md,
    },

    notFoundTitle: {
      ...typography.h3,
      color: colors.text,
    },

    notFoundText: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop:
        spacing.xs,
    },

    backHomeButton: {
      marginTop:
        spacing.xl,
      height: 48,
      paddingHorizontal:
        spacing.xxl,
      borderRadius: 13,
      backgroundColor:
        colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },

    backHomeText: {
      ...typography.button,
      color: colors.white,
    },
  });

export default BookingDetailsScreen;