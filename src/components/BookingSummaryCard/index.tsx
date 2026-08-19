import React from 'react';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  BookingState,
} from '../../types/bookings';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

import {
  typography,
} from '../../themes/typography';

interface Props {
  booking: BookingState;
}

const BookingSummaryCard =
  ({
    booking,
  }: Props) => {
    return (
      <View
        style={
          styles.container
        }
      >
        <Text
          style={
            styles.title
          }
        >
          Booking Summary
        </Text>

        <View
          style={
            styles.provider
          }
        >
          <View
            style={
              styles.providerIcon
            }
          >
            <Text>
              👤
            </Text>
          </View>

          <View>
            <Text
              style={
                styles.providerName
              }
            >
              {
                booking.providerName ??
                'Service Provider'
              }
            </Text>

            <Text
              style={
                styles.serviceName
              }
            >
              {
                booking.service
                  ?.name
              }
            </Text>
          </View>
        </View>

        <View
          style={
            styles.divider
          }
        />

        <View
          style={
            styles.row
          }
        >
          <Text
            style={
              styles.label
            }
          >
            Date
          </Text>

          <Text
            style={
              styles.value
            }
          >
            {booking.date ??
              '-'}
          </Text>
        </View>

        <View
          style={
            styles.row
          }
        >
          <Text
            style={
              styles.label
            }
          >
            Time
          </Text>

          <Text
            style={
              styles.value
            }
          >
            {booking.time ??
              '-'}
          </Text>
        </View>

        <View
          style={
            styles.row
          }
        >
          <Text
            style={
              styles.label
            }
          >
            Location
          </Text>

          <Text
            style={
              styles.value
            }
            numberOfLines={2}
          >
            {booking.location
              ?.address ??
              '-'}
          </Text>
        </View>

        <View
          style={
            styles.divider
          }
        />

        <View
          style={
            styles.row
          }
        >
          <Text
            style={
              styles.label
            }
          >
            Service
          </Text>

          <Text
            style={
              styles.value
            }
          >
            ${booking.subtotal.toFixed(
              2,
            )}
          </Text>
        </View>

        <View
          style={
            styles.row
          }
        >
          <Text
            style={
              styles.label
            }
          >
            Service fee
          </Text>

          <Text
            style={
              styles.value
            }
          >
            ${booking.serviceFee.toFixed(
              2,
            )}
          </Text>
        </View>

        <View
          style={[
            styles.row,
            styles.totalRow,
          ]}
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
              styles.total
            }
          >
            ${booking.total.toFixed(
              2,
            )}
          </Text>
        </View>
      </View>
    );
  };

const styles = StyleSheet.create({
  container: {
    backgroundColor:
      colors.surface,
    borderWidth: 1,
    borderColor:
      colors.border,
    borderRadius: 18,
    padding: spacing.lg,
  },

  title: {
    ...typography.h3,
    color: colors.text,
    marginBottom:
      spacing.lg,
  },

  provider: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  providerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor:
      colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight:
      spacing.sm,
  },

  providerName: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '700',
  },

  serviceName: {
    ...typography.caption,
    color:
      colors.textSecondary,
    marginTop: 2,
  },

  divider: {
    height: 1,
    backgroundColor:
      colors.border,
    marginVertical:
      spacing.md,
  },

  row: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
    marginVertical: 5,
  },

  label: {
    ...typography.bodySmall,
    color:
      colors.textSecondary,
    flex: 1,
  },

  value: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '600',
    textAlign: 'right',
    maxWidth: '60%',
  },

  totalRow: {
    marginTop: spacing.sm,
  },

  totalLabel: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '800',
  },

  total: {
    ...typography.h2,
    color: colors.primary,
  },
});

export default BookingSummaryCard;