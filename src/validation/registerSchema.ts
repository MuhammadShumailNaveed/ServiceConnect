import { z } from 'zod';

export const registerSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(2, 'First name must be at least 2 characters'),

    lastName: z
      .string()
      .trim()
      .min(2, 'Last name must be at least 2 characters'),

    email: z
      .string()
      .trim()
      .email('Please enter a valid email'),

    phoneNumber: z
      .string()
      .trim()
      .min(7, 'Please enter a valid phone number'),

    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password needs an uppercase letter')
      .regex(/[a-z]/, 'Password needs a lowercase letter')
      .regex(/[0-9]/, 'Password needs a number'),

    passwordConfirmation: z
      .string()
      .min(1, 'Please confirm your password'),
  })
  .refine(
    data => data.password === data.passwordConfirmation,
    {
      message: 'Passwords do not match',
      path: ['passwordConfirmation'],
    },
  );

export type RegisterFormData = z.infer<
  typeof registerSchema
>;