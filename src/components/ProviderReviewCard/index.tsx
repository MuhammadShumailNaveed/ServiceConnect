import React from 'react';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type {
  ProviderReview,
} from '../../types/providers';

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
  review: ProviderReview;
}

const ProviderReviewCard = ({
  review,
}: Props) => {
  const customerName =
    review.customerName?.trim() ||
    'Customer';

  const initial =
    customerName
      .charAt(0)
      .toUpperCase();

  const rating =
    Math.max(
      0,
      Math.min(
        5,
        Math.round(
          review.rating ?? 0,
        ),
      ),
    );

  return (
    <View
      style={
        styles.container
      }
    >
      <View
        style={
          styles.header
        }
      >
        <View
          style={
            styles.avatar
          }
        >
          <Text
            style={
              styles.avatarText
            }
          >
            {initial}
          </Text>
        </View>

        <View
          style={
            styles.customerInfo
          }
        >
          <Text
            style={
              styles.name
            }
          >
            {customerName}
          </Text>

          <View
            style={
              styles.ratingRow
            }
          >
            <Text
              style={
                styles.stars
              }
            >
              {'★'.repeat(
                rating,
              )}
            </Text>

            <Text
              style={
                styles.date
              }
            >
              {review.createdAt ||
                ''}
            </Text>
          </View>
        </View>
      </View>

      <Text
        style={
          styles.comment
        }
      >
        {review.comment ||
          'No comment provided.'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical:
      spacing.md,
    borderBottomWidth: 1,
    borderBottomColor:
      colors.border,
  },

  header: {
    flexDirection:
      'row',
    alignItems:
      'center',
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor:
      colors.primaryLight,
    alignItems:
      'center',
    justifyContent:
      'center',
  },

  avatarText: {
    ...typography.bodyMedium,
    color:
      colors.primary,
    fontWeight:
      '700',
  },

  customerInfo: {
    marginLeft:
      spacing.sm,
    flex: 1,
  },

  name: {
    ...typography.bodySmall,
    color:
      colors.text,
    fontWeight:
      '700',
  },

  ratingRow: {
    flexDirection:
      'row',
    alignItems:
      'center',
    marginTop: 3,
  },

  stars: {
    fontSize: 12,
    color:
      colors.warning,
  },

  date: {
    ...typography.caption,
    color:
      colors.textMuted,
    marginLeft:
      spacing.sm,
  },

  comment: {
    ...typography.bodySmall,
    color:
      colors.textSecondary,
    lineHeight: 20,
    marginTop:
      spacing.sm,
  },
});

export default ProviderReviewCard;