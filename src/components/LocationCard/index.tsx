import React from 'react';

import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  BookingLocation,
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
  location?: BookingLocation;
  onPress: () => void;
}

const LocationCard = ({
  location,
  onPress,
}: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.container,
        !location &&
          styles.emptyContainer,
      ]}
    >
      <View
        style={
          styles.iconContainer
        }
      >
        <Text
          style={
            styles.icon
          }
        >
          📍
        </Text>
      </View>

      <View
        style={
          styles.content
        }
      >
        {location ? (
          <>
            <Text
              style={
                styles.title
              }
            >
              Service Location
            </Text>

            <Text
              style={
                styles.address
              }
              numberOfLines={2}
            >
              {
                location.address
              }
            </Text>

            <Text
              style={
                styles.city
              }
            >
              {location.city}
            </Text>
          </>
        ) : (
          <>
            <Text
              style={
                styles.title
              }
            >
              Add service location
            </Text>

            <Text
              style={
                styles.subtitle
              }
            >
              Tell the provider where
              the service is needed.
            </Text>
          </>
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
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderWidth: 1,
    borderColor:
      colors.border,
    borderRadius: 16,
    backgroundColor:
      colors.surface,
  },

  emptyContainer: {
    borderColor:
      colors.primary,
    borderStyle: 'dashed',
  },

  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor:
      colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    fontSize: 20,
  },

  content: {
    flex: 1,
    marginLeft: spacing.md,
  },

  title: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '700',
  },

  address: {
    ...typography.caption,
    color:
      colors.textSecondary,
    marginTop: 3,
  },

  city: {
    ...typography.caption,
    color:
      colors.textMuted,
    marginTop: 2,
  },

  subtitle: {
    ...typography.caption,
    color:
      colors.textSecondary,
    marginTop: 3,
  },

  arrow: {
    fontSize: 28,
    color:
      colors.textSecondary,
    marginLeft: spacing.sm,
  },
});

export default LocationCard;