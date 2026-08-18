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

interface Props {
  rating?: number;
  reviewCount?: number;
}

const ProviderRating = ({
  rating = 0,
  reviewCount = 0,
}: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.ratingBox}>
        <Text style={styles.star}>
          ★
        </Text>

        <Text style={styles.rating}>
          {rating.toFixed(1)}
        </Text>
      </View>

      <Text style={styles.reviews}>
        {reviewCount} reviews
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  star: {
    color: colors.warning,
    fontSize: 17,
  },

  rating: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '700',
    marginLeft: 4,
  },

  reviews: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
});

export default ProviderRating;