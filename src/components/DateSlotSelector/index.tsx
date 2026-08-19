import React, {
  useMemo,
} from 'react';

import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  colors,
} from '../../themes/colors';

import {
  spacing,
} from '../../themes/spacing';

interface Props {
  selectedDate?: string;
  onSelect: (
    date: string,
  ) => void;
}

const DateSelector = ({
  selectedDate,
  onSelect,
}: Props) => {
  const dates = useMemo(() => {
    const result: {
      value: string;
      day: string;
      date: string;
      month: string;
    }[] = [];

    const today =
      new Date();

    for (
      let i = 0;
      i < 14;
      i++
    ) {
      const date =
        new Date(today);

      date.setDate(
        today.getDate() + i,
      );

      const value =
        date
          .toISOString()
          .split('T')[0];

      result.push({
        value,
        day:
          i === 0
            ? 'Today'
            : date.toLocaleDateString(
                'en-US',
                {
                  weekday:
                    'short',
                },
              ),

        date:
          date.getDate().toString(),

        month:
          date.toLocaleDateString(
            'en-US',
            {
              month:
                'short',
            },
          ),
      });
    }

    return result;
  }, []);

  return (
    <View>
      <View
        style={
          styles.container
        }
      >
        {dates.map(item => {
          const selected =
            selectedDate ===
            item.value;

          return (
            <TouchableOpacity
              key={
                item.value
              }
              onPress={() =>
                onSelect(
                  item.value,
                )
              }
              style={[
                styles.dateCard,
                selected &&
                  styles.selectedCard,
              ]}
            >
              <Text
                style={[
                  styles.day,
                  selected &&
                    styles.selectedText,
                ]}
              >
                {item.day}
              </Text>

              <Text
                style={[
                  styles.date,
                  selected &&
                    styles.selectedText,
                ]}
              >
                {item.date}
              </Text>

              <Text
                style={[
                  styles.month,
                  selected &&
                    styles.selectedText,
                ]}
              >
                {item.month}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.sm,
  },

  dateCard: {
    width: 68,
    minHeight: 86,
    borderWidth: 1,
    borderColor:
      colors.border,
    borderRadius: 14,
    backgroundColor:
      colors.surface,
    alignItems: 'center',
    justifyContent:
      'center',
  },

  selectedCard: {
    backgroundColor:
      colors.primary,
    borderColor:
      colors.primary,
  },

  day: {
    fontSize: 12,
    color:
      colors.textSecondary,
    fontWeight: '600',
  },

  date: {
    fontSize: 24,
    color: colors.text,
    fontWeight: '800',
    marginVertical: 3,
  },

  month: {
    fontSize: 11,
    color:
      colors.textMuted,
  },

  selectedText: {
    color: colors.white,
  },
});

export default DateSelector;