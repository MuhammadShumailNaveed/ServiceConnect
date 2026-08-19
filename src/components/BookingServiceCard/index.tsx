import React from 'react';

import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  BookingService,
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
  service: BookingService;
  selected: boolean;
  onPress: () => void;
}

const BookingServiceCard =
  ({
    service,
    selected,
    onPress,
  }: Props) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        style={[
          styles.container,
          selected &&
            styles.selectedContainer,
        ]}
      >
        <View
          style={
            styles.content
          }
        >
          <Text
            style={
              styles.name
            }
          >
            {service.name}
          </Text>

          {service.description ? (
            <Text
              style={
                styles.description
              }
              numberOfLines={2}
            >
              {
                service.description
              }
            </Text>
          ) : null}

          {service.durationMinutes ? (
            <Text
              style={
                styles.duration
              }
            >
              {service.durationMinutes}{' '}
              minutes
            </Text>
          ) : null}
        </View>

        <View
          style={
            styles.right
          }
        >
          <Text
            style={
              styles.price
            }
          >
            ${service.price}
          </Text>

          <View
            style={[
              styles.radio,
              selected &&
                styles.selectedRadio,
            ]}
          >
            {selected ? (
              <View
                style={
                  styles.radioInner
                }
              />
            ) : null}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor:
      colors.border,
    borderRadius: 16,
    backgroundColor:
      colors.surface,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom:
      spacing.sm,
  },

  selectedContainer: {
    borderColor:
      colors.primary,
    backgroundColor:
      colors.primaryLight,
  },

  content: {
    flex: 1,
    paddingRight:
      spacing.md,
  },

  name: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '700',
  },

  description: {
    ...typography.caption,
    color:
      colors.textSecondary,
    marginTop:
      spacing.xs,
    lineHeight: 18,
  },

  duration: {
    ...typography.caption,
    color:
      colors.textMuted,
    marginTop:
      spacing.sm,
  },

  right: {
    alignItems: 'flex-end',
    justifyContent:
      'space-between',
  },

  price: {
    ...typography.bodyMedium,
    color: colors.text,
    fontWeight: '700',
    marginBottom:
      spacing.md,
  },

  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor:
      colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectedRadio: {
    borderColor:
      colors.primary,
  },

  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor:
      colors.primary,
  },
});

export default BookingServiceCard;