import { StyleSheet } from "react-native";

import { colors } from '../../../themes/colors';
import { spacing } from '../../../themes/spacing';
import { typography } from '../../../themes/typography';
export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },

  title: {
    ...typography.h3,
    color: colors.text,
  },

  action: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: '600',
  },
});
