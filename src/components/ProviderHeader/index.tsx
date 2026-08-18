import React from 'react';

import {
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  ProviderDetails,
} from '../../types/providers';

import ProviderRating from '../ProviderRating'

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
  provider: ProviderDetails;
}

const ProviderHeader = ({
  provider,
}: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        {provider.image ? (
          <Image
            source={{
              uri: provider.image,
            }}
            style={styles.image}
          />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              {provider.name
                .charAt(0)
                .toUpperCase()}
            </Text>
          </View>
        )}

        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text
              style={styles.name}
              numberOfLines={2}
            >
              {provider.name}
            </Text>

            {provider.verified ? (
              <View style={styles.verified}>
                <Text
                  style={styles.verifiedText}
                >
                  ✓
                </Text>
              </View>
            ) : null}
          </View>

          {provider.category ? (
            <Text style={styles.category}>
              {provider.category}
            </Text>
          ) : null}

          <ProviderRating
            rating={provider.rating}
            reviewCount={
              provider.reviewCount
            }
          />

          {provider.distance !==
          undefined ? (
            <Text style={styles.distance}>
              {provider.distance.toFixed(
                1,
              )}{' '}
              km away
            </Text>
          ) : null}
        </View>
      </View>

      {provider.description ? (
        <Text style={styles.description}>
          {provider.description}
        </Text>
      ) : null}

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>
            {provider.completedJobs ??
              0}
          </Text>

          <Text style={styles.statLabel}>
            Jobs Completed
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.stat}>
          <Text style={styles.statValue}>
            {provider.rating?.toFixed(
              1,
            ) ?? '0.0'}
          </Text>

          <Text style={styles.statLabel}>
            Rating
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.stat}>
          <Text style={styles.statValue}>
            {provider.reviewCount ??
              0}
          </Text>

          <Text style={styles.statLabel}>
            Reviews
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 18,
    marginBottom: spacing.lg,
  },

  topRow: {
    flexDirection: 'row',
  },

  image: {
    width: 92,
    height: 92,
    borderRadius: 18,
  },

  placeholder: {
    width: 92,
    height: 92,
    borderRadius: 18,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  placeholderText: {
    fontSize: 32,
    color: colors.primary,
    fontWeight: '700',
  },

  info: {
    flex: 1,
    marginLeft: spacing.md,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  name: {
    ...typography.h3,
    color: colors.text,
    flex: 1,
  },

  verified: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.xs,
    marginTop: 2,
  },

  verifiedText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },

  category: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 3,
    marginBottom: spacing.xs,
  },

  distance: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },

  description: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 21,
    marginTop: spacing.lg,
  },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },

  stat: {
    alignItems: 'center',
    flex: 1,
  },

  statValue: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '700',
  },

  statLabel: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 3,
    textAlign: 'center',
  },

  divider: {
    width: 1,
    height: 34,
    backgroundColor: colors.border,
  },
});

export default ProviderHeader;