import { StyleSheet } from "react-native";
import { colors } from '../../themes/colors';
import { spacing } from '../../themes/spacing';
import { typography } from '../../themes/typography';


export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  flex: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.xxl,
  },

  header: {
    marginBottom: spacing.xxxl,
  },

  title: {
    ...typography.h1,
    color: colors.text,
  },

  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },

  form: {
    width: '100%',
  },

  label: {
    ...typography.bodyMedium,
    color: colors.text,
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 16,
  },

  forgotPassword: {
    ...typography.bodySmall,
    color: colors.primary,
    textAlign: 'right',
    marginTop: spacing.md,
  },

  error: {
    ...typography.bodySmall,
    color: colors.error,
    marginTop: spacing.lg,
  },

  button: {
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xxl,
  },

  buttonText: {
    ...typography.button,
    color: colors.white,
  },
  registerLink: {
  alignItems: 'center',
  marginTop: spacing.xl,
},

registerText: {
  ...typography.bodySmall,
  color: colors.textSecondary,
},

registerHighlight: {
  color: colors.primary,
  fontWeight: '600',
},
});
