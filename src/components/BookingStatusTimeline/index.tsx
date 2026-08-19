import React from 'react';

import {
  StyleSheet,
  Text,
  View,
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

import {
  BookingStatusHistory,
} from '../../types/bookings';

interface Props {
  items: BookingStatusHistory[];
}

const BookingStatusTimeline = ({
  items,
}: Props) => {
  return (
    <View style={styles.container}>
      {items.map(
        (item, index) => {
          const isLast =
            index ===
            items.length - 1;

          return (
            <View
              key={item.id}
              style={styles.row}
            >
              <View
                style={styles.timeline}
              >
                <View
                  style={[
                    styles.dot,
                    isLast &&
                      styles.activeDot,
                  ]}
                />

                {!isLast && (
                  <View
                    style={
                      styles.line
                    }
                  />
                )}
              </View>

              <View
                style={
                  styles.content
                }
              >
                <Text
                  style={
                    styles.title
                  }
                >
                  {item.label}
                </Text>

                {item.description ? (
                  <Text
                    style={
                      styles.description
                    }
                  >
                    {item.description}
                  </Text>
                ) : null}

                <Text
                  style={
                    styles.timestamp
                  }
                >
                  {item.timestamp}
                </Text>
              </View>
            </View>
          );
        },
      )}
    </View>
  );
};

const styles =
  StyleSheet.create({
    container: {
      marginTop: spacing.md,
    },

    row: {
      flexDirection: 'row',
    },

    timeline: {
      width: 28,
      alignItems: 'center',
    },

    dot: {
      width: 11,
      height: 11,
      borderRadius: 6,
      backgroundColor:
        colors.border,
      marginTop: 3,
    },

    activeDot: {
      backgroundColor:
        colors.primary,
    },

    line: {
      width: 2,
      flex: 1,
      minHeight: 45,
      backgroundColor:
        colors.border,
      marginVertical: 2,
    },

    content: {
      flex: 1,
      paddingBottom:
        spacing.lg,
      paddingLeft:
        spacing.sm,
    },

    title: {
      ...typography.bodyMedium,
      color: colors.text,
      fontWeight: '700',
    },

    description: {
      ...typography.bodySmall,
      color:
        colors.textSecondary,
      marginTop: 3,
      lineHeight: 19,
    },

    timestamp: {
      ...typography.caption,
      color: colors.textMuted,
      marginTop: spacing.xs,
    },
  });

export default BookingStatusTimeline;