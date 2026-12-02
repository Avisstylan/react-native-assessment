
import { z } from 'zod';

export const signUpSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, 'Username must contain at least 3 characters'),

    email: z
      .string()
      .trim()
      .min(1, 'Email is required')
      .email('Enter a valid email address'),

    password: z
      .string()
      .min(8, 'Password must contain at least 8 characters'),

    confrimPassword: z
      .string()
      .min(1, 'Please confirm your password'),
  })
  .refine(
    data => data.password === data.confrimPassword,
    {
      message: 'Passwords do not match',
      path: ['confirmPassword'],
    },
  );

export const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),

  password: z
    .string()
    .min(1, 'Password is required'),
});

export type SignUpValues = z.infer<typeof signUpSchema>;
export type SignInValues = z.infer<typeof signInSchema>;
