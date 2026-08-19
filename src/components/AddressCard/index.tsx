import React from 'react';

import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  Address,
} from '../../types/address';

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
  address: Address;

  selected?: boolean;

  onPress?: () => void;

  onEdit?: () => void;

  onDelete?: () => void;
}

const getIcon = (
  type: Address['type'],
) => {
  switch (type) {
    case 'home':
      return '🏠';

    case 'work':
      return '💼';

    default:
      return '📍';
  }
};

const AddressCard =
  ({
    address,
    selected = false,
    onPress,
    onEdit,
    onDelete,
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
          style={[
            styles.iconContainer,

            selected &&
              styles.selectedIconContainer,
          ]}
        >
          <Text
            style={
              styles.icon
            }
          >
            {getIcon(
              address.type,
            )}
          </Text>
        </View>

        <View
          style={
            styles.content
          }
        >
          <View
            style={
              styles.titleRow
            }
          >
            <Text
              style={
                styles.label
              }
            >
              {address.label}
            </Text>

            {address.isDefault && (
              <View
                style={
                  styles.defaultBadge
                }
              >
                <Text
                  style={
                    styles.defaultText
                  }
                >
                  Default
                </Text>
              </View>
            )}
          </View>

          <Text
            style={
              styles.address
            }
          >
            {
              address.addressLine
            }
          </Text>

          <Text
            style={
              styles.city
            }
          >
            {address.city}
            {address.postalCode
              ? `, ${address.postalCode}`
              : ''}
          </Text>

          {(onEdit ||
            onDelete) && (
            <View
              style={
                styles.actions
              }
            >
              {onEdit && (
                <TouchableOpacity
                  onPress={
                    onEdit
                  }
                  hitSlop={{
                    top: 8,
                    bottom: 8,
                    left: 8,
                    right: 8,
                  }}
                >
                  <Text
                    style={
                      styles.editText
                    }
                  >
                    Edit
                  </Text>
                </TouchableOpacity>
              )}

              {onDelete && (
                <TouchableOpacity
                  onPress={
                    onDelete
                  }
                  hitSlop={{
                    top: 8,
                    bottom: 8,
                    left: 8,
                    right: 8,
                  }}
                >
                  <Text
                    style={
                      styles.deleteText
                    }
                  >
                    Delete
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>

        {selected && (
          <View
            style={
              styles.check
            }
          >
            <Text
              style={
                styles.checkText
              }
            >
              ✓
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

const styles =
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor:
        colors.surface,
      borderWidth: 1,
      borderColor:
        colors.border,
      borderRadius: 16,
      padding: spacing.md,
      marginBottom:
        spacing.md,
    },

    selectedContainer: {
      borderColor:
        colors.primary,
      borderWidth: 1.5,
    },

    iconContainer: {
      width: 46,
      height: 46,
      borderRadius: 23,
      backgroundColor:
        '#F2F4F5',
      alignItems: 'center',
      justifyContent: 'center',
    },

    selectedIconContainer: {
      backgroundColor:
        '#E8F8FA',
    },

    icon: {
      fontSize: 21,
    },

    content: {
      flex: 1,
      marginLeft: spacing.md,
      paddingRight: spacing.md,
    },

    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    label: {
      ...typography.bodyMedium,
      color: colors.text,
      fontWeight: '800',
    },

    defaultBadge: {
      marginLeft: spacing.sm,
      paddingHorizontal:
        spacing.sm,
      paddingVertical:
        3,
      borderRadius: 999,
      backgroundColor:
        '#E8F7EF',
    },

    defaultText: {
      ...typography.caption,
      color: '#16834A',
      fontWeight: '700',
    },

    address: {
      ...typography.bodySmall,
      color: colors.text,
      marginTop: spacing.sm,
      lineHeight: 19,
    },

    city: {
      ...typography.caption,
      color:
        colors.textSecondary,
      marginTop: 3,
    },

    actions: {
      flexDirection: 'row',
      gap: spacing.lg,
      marginTop: spacing.md,
    },

    editText: {
      ...typography.bodySmall,
      color: colors.primary,
      fontWeight: '700',
    },

    deleteText: {
      ...typography.bodySmall,
      color: '#C62828',
      fontWeight: '700',
    },

    check: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor:
        colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'absolute',
      right: spacing.md,
      top: spacing.md,
    },

    checkText: {
      color: colors.white,
      fontWeight: '800',
      fontSize: 14,
    },
  });

export default AddressCard;