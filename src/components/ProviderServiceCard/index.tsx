import React from 'react';

import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  ProviderService,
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
  service: ProviderService;

  onPress?: (
    service: ProviderService,
  ) => void;
}

const ProviderServiceCard = ({
  service,
  onPress,
}: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() =>
        onPress?.(service)
      }
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.name}>
          {service.name}
        </Text>

        {service.description ? (
          <Text
            style={styles.description}
            numberOfLines={2}
          >
            {service.description}
          </Text>
        ) : null}

        <View style={styles.metaRow}>
          {service.durationMinutes ? (
            <Text style={styles.meta}>
              {service.durationMinutes}{' '}
              min
            </Text>
          ) : null}

          {service.priceUnit ? (
            <Text style={styles.meta}>
              {service.priceUnit}
            </Text>
          ) : null}
        </View>
      </View>

      <View style={styles.priceContainer}>
        <Text style={styles.price}>
          Rs. {Number(service.price || 0).toFixed(0)}
        </Text>

        <Text style={styles.bookText}>
          Book
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: 100,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },

  content: {
    flex: 1,
    paddingRight: spacing.md,
  },

  name: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '700',
  },

  description: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    lineHeight: 18,
  },

  metaRow: {
    flexDirection: 'row',
    marginTop: spacing.sm,
  },

  meta: {
    ...typography.caption,
    color: colors.textMuted,
    marginRight: spacing.md,
  },

  priceContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },

  price: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '700',
  },

  bookText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
    marginTop: 5,
  },
});

export default ProviderServiceCard;