import React, { useEffect, useState } from 'react';
import {
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';

import { ProviderFilters } from '../../types/providers';

import { colors } from '../../themes/colors';
import { spacing } from '../../themes/spacing';
import { typography } from '../../themes/typography';

interface Category {
  id: string;
  name: string;
}

interface ProviderFilterSheetProps {
  visible: boolean;
  filters: ProviderFilters;
  categories?: Category[];
  onApply: (filters: ProviderFilters) => void;
  onClose: () => void;
  onReset?: () => void;
}

const ProviderFilterSheet = ({
  visible,
  filters,
  categories = [],
  onApply,
  onClose,
  onReset,
}: ProviderFilterSheetProps) => {
  const [localFilters, setLocalFilters] =
    useState<ProviderFilters>(filters);

  const [showDatePicker, setShowDatePicker] =
    useState(false);

  useEffect(() => {
    if (visible) {
      setLocalFilters(filters);
    }
  }, [visible, filters]);

  const updateFilter = <K extends keyof ProviderFilters>(
    key: K,
    value: ProviderFilters[K],
  ) => {
    setLocalFilters(previous => ({
      ...previous,
      [key]: value,
    }));
  };

  const handleReset = () => {
    const resetFilters: ProviderFilters = {};

    setLocalFilters(resetFilters);

    if (onReset) {
      onReset();
    }

    onApply(resetFilters);
  };

  const handleApply = () => {
    const cleanedFilters: ProviderFilters = {
      ...localFilters,
    };

    if (
      cleanedFilters.city !== undefined &&
      !cleanedFilters.city.trim()
    ) {
      delete cleanedFilters.city;
    }

    if (
      cleanedFilters.minPrice !== undefined &&
      Number.isNaN(cleanedFilters.minPrice)
    ) {
      delete cleanedFilters.minPrice;
    }

    if (
      cleanedFilters.maxPrice !== undefined &&
      Number.isNaN(cleanedFilters.maxPrice)
    ) {
      delete cleanedFilters.maxPrice;
    }

    if (
      cleanedFilters.minPrice !== undefined &&
      cleanedFilters.maxPrice !== undefined &&
      cleanedFilters.minPrice >
        cleanedFilters.maxPrice
    ) {
      const oldMin = cleanedFilters.minPrice;

      cleanedFilters.minPrice =
        cleanedFilters.maxPrice;

      cleanedFilters.maxPrice = oldMin;
    }

    onApply(cleanedFilters);
    onClose();
  };

  const handleDateChange = (
    _event: any,
    selectedDate?: Date,
  ) => {
    setShowDatePicker(false);

    if (!selectedDate) {
      return;
    }

    const year = selectedDate.getFullYear();
    const month = String(
      selectedDate.getMonth() + 1,
    ).padStart(2, '0');
    const day = String(
      selectedDate.getDate(),
    ).padStart(2, '0');

    updateFilter(
      'availabilityDate',
      `${year}-${month}-${day}`,
    );
  };

  const selectedDate = localFilters.availabilityDate
    ? new Date(
        `${localFilters.availabilityDate}T00:00:00`,
      )
    : new Date();

  const formatDate = (
    date?: string,
  ) => {
    if (!date) {
      return 'Select availability date';
    }

    const parsed = new Date(
      `${date}T00:00:00`,
    );

    if (Number.isNaN(parsed.getTime())) {
      return 'Select availability date';
    }

    return parsed.toLocaleDateString(
      undefined,
      {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      },
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>
              Filters
            </Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onClose}
            >
              <Text style={styles.closeText}>
                Close
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
              styles.content
            }
          >
            {/* CATEGORY */}

            <Text style={styles.sectionTitle}>
              Service Category
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={
                false
              }
              contentContainerStyle={
                styles.categoryContainer
              }
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() =>
                  updateFilter(
                    'categoryId',
                    undefined,
                  )
                }
                style={[
                  styles.categoryChip,
                  !localFilters.categoryId &&
                    styles.categoryChipSelected,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    !localFilters.categoryId &&
                      styles.categoryTextSelected,
                  ]}
                >
                  All
                </Text>
              </TouchableOpacity>

              {categories.map(category => {
                const selected =
                  localFilters.categoryId ===
                  category.id;

                return (
                  <TouchableOpacity
                    key={category.id}
                    activeOpacity={0.8}
                    onPress={() =>
                      updateFilter(
                        'categoryId',
                        category.id,
                      )
                    }
                    style={[
                      styles.categoryChip,
                      selected &&
                        styles.categoryChipSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        selected &&
                          styles.categoryTextSelected,
                      ]}
                    >
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* CITY */}

            <Text style={styles.sectionTitle}>
              City
            </Text>

            <TextInput
              value={localFilters.city ?? ''}
              onChangeText={value =>
                updateFilter(
                  'city',
                  value,
                )
              }
              placeholder="Enter city"
              placeholderTextColor={
                colors.textMuted
              }
              autoCapitalize="words"
              style={styles.input}
            />

            {/* RATING */}

            <Text style={styles.sectionTitle}>
              Minimum Rating
            </Text>

            <View style={styles.optionRow}>
              {[0, 3, 3.5, 4, 4.5].map(
                rating => {
                  const selected =
                    localFilters.minRating ===
                    rating;

                  return (
                    <TouchableOpacity
                      key={rating}
                      activeOpacity={0.8}
                      onPress={() =>
                        updateFilter(
                          'minRating',
                          rating === 0
                            ? undefined
                            : rating,
                        )
                      }
                      style={[
                        styles.ratingChip,
                        selected &&
                          styles.ratingChipSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.ratingText,
                          selected &&
                            styles.ratingTextSelected,
                        ]}
                      >
                        {rating === 0
                          ? 'Any'
                          : `${rating}+`}
                      </Text>
                    </TouchableOpacity>
                  );
                },
              )}
            </View>

            {/* PRICE */}

            <Text style={styles.sectionTitle}>
              Price Range
            </Text>

            <View style={styles.priceRow}>
              <View style={styles.priceField}>
                <Text style={styles.fieldLabel}>
                  Minimum
                </Text>

                <TextInput
                  value={
                    localFilters.minPrice !==
                    undefined
                      ? String(
                          localFilters.minPrice,
                        )
                      : ''
                  }
                  onChangeText={value => {
                    const number =
                      Number(value);

                    updateFilter(
                      'minPrice',
                      value.trim()
                        ? number
                        : undefined,
                    );
                  }}
                  placeholder="Min"
                  placeholderTextColor={
                    colors.textMuted
                  }
                  keyboardType="numeric"
                  style={styles.input}
                />
              </View>

              <View style={styles.priceField}>
                <Text style={styles.fieldLabel}>
                  Maximum
                </Text>

                <TextInput
                  value={
                    localFilters.maxPrice !==
                    undefined
                      ? String(
                          localFilters.maxPrice,
                        )
                      : ''
                  }
                  onChangeText={value => {
                    const number =
                      Number(value);

                    updateFilter(
                      'maxPrice',
                      value.trim()
                        ? number
                        : undefined,
                    );
                  }}
                  placeholder="Max"
                  placeholderTextColor={
                    colors.textMuted
                  }
                  keyboardType="numeric"
                  style={styles.input}
                />
              </View>
            </View>

            {/* AVAILABILITY DATE */}

            <Text style={styles.sectionTitle}>
              Availability
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                setShowDatePicker(true)
              }
              style={styles.dateButton}
            >
              <View>
                <Text style={styles.dateLabel}>
                  Available On
                </Text>

                <Text
                  style={styles.dateValue}
                >
                  {formatDate(
                    localFilters.availabilityDate,
                  )}
                </Text>
              </View>

              <Text style={styles.dateIcon}>
                📅
              </Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={selectedDate}
                mode="date"
                display={
                  Platform.OS === 'ios'
                    ? 'spinner'
                    : 'default'
                }
                minimumDate={new Date()}
                onChange={
                  handleDateChange
                }
              />
            )}

            {/* AVAILABLE ONLY */}

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                updateFilter(
                  'availableOnly',
                  !localFilters.availableOnly,
                )
              }
              style={styles.switchRow}
            >
              <View>
                <Text style={styles.switchTitle}>
                  Available providers only
                </Text>

                <Text
                  style={styles.switchDescription}
                >
                  Hide providers that aren't currently
                  available.
                </Text>
              </View>

              <View
                style={[
                  styles.checkbox,
                  localFilters.availableOnly &&
                    styles.checkboxSelected,
                ]}
              >
                {localFilters.availableOnly && (
                  <Text
                    style={styles.checkmark}
                  >
                    ✓
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          </ScrollView>

          {/* ACTIONS */}

          <View style={styles.actions}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleReset}
              style={styles.resetButton}
            >
              <Text
                style={styles.resetButtonText}
              >
                Reset
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleApply}
              style={styles.applyButton}
            >
              <Text
                style={styles.applyButtonText}
              >
                Apply Filters
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor:
      'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },

  sheet: {
    maxHeight: '92%',
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },

  header: {
    height: 64,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  title: {
    ...typography.h3,
    color: colors.text,
  },

  closeText: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: '700',
  },

  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },

  sectionTitle: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '800',
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },

  categoryContainer: {
    gap: spacing.xs,
    paddingBottom: spacing.xs,
  },

  categoryChip: {
    paddingHorizontal: spacing.md,
    minHeight: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  categoryText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '700',
  },

  categoryTextSelected: {
    color: colors.white,
  },

  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    color: colors.text,
    ...typography.bodySmall,
  },

  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },

  ratingChip: {
    minWidth: 58,
    minHeight: 40,
    paddingHorizontal: spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },

  ratingChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  ratingText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '700',
  },

  ratingTextSelected: {
    color: colors.white,
  },

  priceRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },

  priceField: {
    flex: 1,
  },

  fieldLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },

  dateButton: {
    minHeight: 62,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dateLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  dateValue: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '700',
    marginTop: 2,
  },

  dateIcon: {
    fontSize: 22,
  },

  switchRow: {
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  switchTitle: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '700',
  },

  switchDescription: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
    maxWidth: 250,
  },

  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  checkmark: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 16,
  },

  actions: {
    padding: spacing.lg,
    paddingTop: spacing.sm,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: 'row',
    gap: spacing.sm,
  },

  resetButton: {
    flex: 1,
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  resetButtonText: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '800',
  },

  applyButton: {
    flex: 2,
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  applyButtonText: {
    ...typography.bodySmall,
    color: colors.white,
    fontWeight: '800',
  },
});

export default ProviderFilterSheet;