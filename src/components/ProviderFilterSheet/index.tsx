import React, {
  useEffect,
  useState,
} from 'react';

import {
  Modal,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  ProviderFilters,
} from '../../types/providers';

import {
  colors,
} from '../../themes/colors';
import { styles } from './style';
interface Props {
  visible: boolean;

  filters: ProviderFilters;

  onApply: (
    filters: ProviderFilters,
  ) => void;

  onClose: () => void;

  onReset: () => void;
}

const RADIUS_OPTIONS = [
  5,
  10,
  25,
  50,
];

const RATING_OPTIONS = [
  0,
  3,
  4,
  4.5,
];

const ProviderFilterSheet = ({
  visible,
  filters,
  onApply,
  onClose,
  onReset,
}: Props) => {
  const [
    localFilters,
    setLocalFilters,
  ] = useState<ProviderFilters>(
    filters,
  );

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters, visible]);

  const updateFilter = <
    K extends keyof ProviderFilters,
  >(
    key: K,
    value: ProviderFilters[K],
  ) => {
    setLocalFilters(
      previous => ({
        ...previous,
        [key]: value,
      }),
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
        />

        <View style={styles.sheet}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <Text style={styles.title}>
              Filters
            </Text>

            <TouchableOpacity
              onPress={onReset}
            >
              <Text style={styles.reset}>
                Reset
              </Text>
            </TouchableOpacity>
          </View>

          {/* DISTANCE */}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Distance
            </Text>

            <View style={styles.optionsRow}>
              {RADIUS_OPTIONS.map(
                radius => {
                  const selected =
                    localFilters.radius ===
                    radius;

                  return (
                    <TouchableOpacity
                      key={radius}
                      style={[
                        styles.option,
                        selected &&
                          styles.optionSelected,
                      ]}
                      onPress={() =>
                        updateFilter(
                          'radius',
                          radius,
                        )
                      }
                    >
                      <Text
                        style={[
                          styles.optionText,
                          selected &&
                            styles.optionTextSelected,
                        ]}
                      >
                        {radius} km
                      </Text>
                    </TouchableOpacity>
                  );
                },
              )}
            </View>
          </View>

          {/* RATING */}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Minimum Rating
            </Text>

            <View style={styles.optionsRow}>
              {RATING_OPTIONS.map(
                rating => {
                  const selected =
                    localFilters.minRating ===
                    rating;

                  return (
                    <TouchableOpacity
                      key={rating}
                      style={[
                        styles.option,
                        selected &&
                          styles.optionSelected,
                      ]}
                      onPress={() =>
                        updateFilter(
                          'minRating',
                          rating,
                        )
                      }
                    >
                      <Text
                        style={[
                          styles.optionText,
                          selected &&
                            styles.optionTextSelected,
                        ]}
                      >
                        {rating === 0
                          ? 'Any'
                          : `${rating}+ ★`}
                      </Text>
                    </TouchableOpacity>
                  );
                },
              )}
            </View>
          </View>

          {/* PRICE */}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Maximum Hourly Price
            </Text>

            <View style={styles.optionsRow}>
              {[50, 100, 150, 250].map(
                price => {
                  const selected =
                    localFilters.maxPrice ===
                    price;

                  return (
                    <TouchableOpacity
                      key={price}
                      style={[
                        styles.option,
                        selected &&
                          styles.optionSelected,
                      ]}
                      onPress={() =>
                        updateFilter(
                          'maxPrice',
                          price,
                        )
                      }
                    >
                      <Text
                        style={[
                          styles.optionText,
                          selected &&
                            styles.optionTextSelected,
                        ]}
                      >
                        ${price}
                      </Text>
                    </TouchableOpacity>
                  );
                },
              )}
            </View>
          </View>

          {/* AVAILABILITY */}

          <View style={styles.availabilityRow}>
            <View>
              <Text
                style={styles.availabilityTitle}
              >
                Available providers only
              </Text>

              <Text
                style={styles.availabilitySubtitle}
              >
                Show providers available for
                booking
              </Text>
            </View>

            <Switch
              value={
                localFilters.availableOnly ??
                false
              }
              onValueChange={value =>
                updateFilter(
                  'availableOnly',
                  value,
                )
              }
              trackColor={{
                false: colors.border,
                true: colors.primaryLight,
              }}
              thumbColor={
                localFilters.availableOnly
                  ? colors.primary
                  : colors.textMuted
              }
            />
          </View>

          {/* APPLY */}

          <TouchableOpacity
            style={styles.applyButton}
            onPress={() =>
              onApply(localFilters)
            }
          >
            <Text style={styles.applyText}>
              Apply Filters
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default ProviderFilterSheet;