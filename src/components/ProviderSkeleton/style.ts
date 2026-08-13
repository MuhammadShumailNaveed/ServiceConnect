import { StyleSheet } from "react-native";

import { colors } from '../../themes/colors';
import { spacing } from '../../themes/spacing';

export const styles = StyleSheet.create({
  container: {
    height: 88,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.border,
  },

  info: {
    flex: 1,
    marginLeft: spacing.md,
  },

  lineLarge: {
    width: '65%',
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.border,
  },

  lineSmall: {
    width: '40%',
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.border,
    marginTop: 8,
  },

  lineMedium: {
    width: '55%',
    height: 8,
    borderRadius: 5,
    backgroundColor: colors.border,
    marginTop: 8,
  },

  price: {
    width: 42,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.border,
  },
});
