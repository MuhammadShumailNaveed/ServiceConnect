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

interface Props {
  currentStep: number;
  totalSteps?: number;
}

const BookingProgress = ({
  currentStep,
  totalSteps = 4,
}: Props) => {
  return (
    <View
      style={styles.container}
    >
      {Array.from({
        length: totalSteps,
      }).map((_, index) => {
        const step =
          index + 1;

        const active =
          step <= currentStep;

        return (
          <React.Fragment
            key={step}
          >
            <View
              style={[
                styles.circle,
                active &&
                  styles.activeCircle,
              ]}
            >
              <Text
                style={[
                  styles.number,
                  active &&
                    styles.activeNumber,
                ]}
              >
                {step}
              </Text>
            </View>

            {step <
              totalSteps && (
              <View
                style={[
                  styles.line,
                  step <
                    currentStep &&
                    styles.activeLine,
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'center',
    paddingVertical:
      spacing.md,
  },

  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor:
      colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:
      colors.surface,
  },

  activeCircle: {
    backgroundColor:
      colors.primary,
    borderColor:
      colors.primary,
  },

  number: {
    fontSize: 12,
    fontWeight: '700',
    color:
      colors.textSecondary,
  },

  activeNumber: {
    color: colors.white,
  },

  line: {
    width: 38,
    height: 2,
    backgroundColor:
      colors.border,
  },

  activeLine: {
    backgroundColor:
      colors.primary,
  },
});

export default BookingProgress;