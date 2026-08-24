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

  isDateAvailable?: (
    date: string,
  ) => boolean;
}

const DateSelector = ({
  selectedDate,
  onSelect,
  isDateAvailable,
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

    today.setHours(
      0,
      0,
      0,
      0,
    );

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


      const year =
        date.getFullYear();

      const monthNumber =
        String(
          date.getMonth() + 1,
        ).padStart(2, '0');

      const dayNumber =
        String(
          date.getDate(),
        ).padStart(2, '0');

      const value =
        `${year}-${monthNumber}-${dayNumber}`;

      result.push({
        value,

        day:
          i === 0
            ? 'Today'
            : date.toLocaleDateString(
                'en-US',
                {
                  weekday: 'short',
                },
              ),

        date:
          date
            .getDate()
            .toString(),

        month:
          date.toLocaleDateString(
            'en-US',
            {
              month: 'short',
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

          const available =
            isDateAvailable
              ? isDateAvailable(
                  item.value,
                )
              : true;

          return (
            <TouchableOpacity
              key={
                item.value
              }

              activeOpacity={
                available
                  ? 0.8
                  : 1
              }

              disabled={
                !available
              }

              onPress={() =>
                onSelect(
                  item.value,
                )
              }

              style={[
                styles.dateCard,

                selected &&
                  available &&
                  styles.selectedCard,

                !available &&
                  styles.disabledCard,
              ]}
            >

              <Text
                style={[
                  styles.day,

                  selected &&
                    available &&
                    styles.selectedText,

                  !available &&
                    styles.disabledText,
                ]}
              >
                {item.day}
              </Text>

              <Text
                style={[
                  styles.date,

                  selected &&
                    available &&
                    styles.selectedText,

                  !available &&
                    styles.disabledText,
                ]}
              >
                {item.date}
              </Text>

              <Text
                style={[
                  styles.month,

                  selected &&
                    available &&
                    styles.selectedText,

                  !available &&
                    styles.disabledText,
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

const styles =
  StyleSheet.create({

    container: {
      flexDirection:
        'row',

      gap:
        spacing.sm,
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

      alignItems:
        'center',

      justifyContent:
        'center',
    },

    selectedCard: {
      backgroundColor:
        colors.primary,

      borderColor:
        colors.primary,
    },

    disabledCard: {
      backgroundColor:
        colors.background,

      borderColor:
        colors.border,

      opacity: 0.45,
    },

    day: {
      fontSize: 12,

      color:
        colors.textSecondary,

      fontWeight:
        '600',
    },

    date: {
      fontSize: 24,

      color:
        colors.text,

      fontWeight:
        '800',

      marginVertical: 3,
    },

    month: {
      fontSize: 11,

      color:
        colors.textMuted,
    },

    selectedText: {
      color:
        colors.white,
    },

    disabledText: {
      color:
        colors.textMuted,
    },

  });

export default DateSelector;