import { StyleSheet } from "react-native";
import { colors } from '../../themes/colors';
import { spacing } from '../../themes/spacing';
import { typography } from '../../themes/typography';

export const styles = StyleSheet.create({
  container: {
    width: 82,
    alignItems: 'center',
    marginRight: spacing.md,
  },

  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 26,
  },

  name: {
    ...typography.caption,
    color: colors.text,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});
