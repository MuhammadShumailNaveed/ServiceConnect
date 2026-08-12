import { spacing } from '../../themes/spacing';
import { typography } from '../../themes/typography';
import { StyleSheet } from 'react-native';
import { colors } from '../../themes/colors';
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxl,
  },

  logo: {
    ...typography.h1,
    color: colors.primary,
  },

  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },

  loader: {
    marginTop: spacing.xxl,
  },
});
