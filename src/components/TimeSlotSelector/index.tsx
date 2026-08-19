import React from 'react';

import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  BookingTimeSlot,
} from '../../types/bookings';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

interface Props {
  slots: BookingTimeSlot[];
  selectedTime?: string;
  onSelect: (
    time: string,
  ) => void;
}

const TimeSlotSelector =
  ({
    slots,
    selectedTime,
    onSelect,
  }: Props) => {
    return (
      <View
        style={
          styles.container
        }
      >
        {slots.map(slot => {
          const selected =
            selectedTime ===
            slot.id;

          return (
            <TouchableOpacity
              key={slot.id}
              disabled={
                !slot.available
              }
              onPress={() =>
                onSelect(
                  slot.id,
                )
              }
              style={[
                styles.slot,
                selected &&
                  styles.selectedSlot,
                !slot.available &&
                  styles.disabledSlot,
              ]}
            >
              <Text
                style={[
                  styles.text,
                  selected &&
                    styles.selectedText,
                  !slot.available &&
                    styles.disabledText,
                ]}
              >
                {slot.time}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },

  slot: {
    width: '31%',
    minHeight: 48,
    borderWidth: 1,
    borderColor:
      colors.border,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent:
      'center',
    backgroundColor:
      colors.surface,
  },

  selectedSlot: {
    backgroundColor:
      colors.primary,
    borderColor:
      colors.primary,
  },

  disabledSlot: {
    backgroundColor:
      colors.background,
    opacity: 0.5,
  },

  text: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '600',
  },

  selectedText: {
    color: colors.white,
  },

  disabledText: {
    color:
      colors.textMuted,
  },
});

export default TimeSlotSelector;