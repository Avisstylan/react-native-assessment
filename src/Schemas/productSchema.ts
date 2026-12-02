
import { z } from 'zod';

export const productSchema = z.object({
  productName: z
    .string()
    .trim()
    .min(1, 'Product name is required')
    .min(3, 'Product name must contain at least 3 characters')
    .max(100, 'Product name cannot exceed 100 characters'),

  sku: z
    .string()
    .trim()
    .min(1, 'SKU is required')
    .min(3, 'SKU must contain at least 3 characters')
    .max(30, 'SKU cannot exceed 30 characters'),

  category: z
    .string()
    .trim()
    .min(1, 'Category is required'),

  description: z
    .string()
    .trim()
    .max(500, 'Description cannot exceed 500 characters'),

  sellingPrice: z
    .string()
    .trim()
    .min(1, 'Selling price is required')
    .regex(
      /^\d+(\.\d{1,2})?$/,
      'Enter a valid price',
    )
    .refine(value => Number(value) > 0, {
      message: 'Selling price must be greater than zero',
    }),

  currentStock: z
    .string()
    .trim()
    .min(1, 'Current stock is required')
    .regex(/^\d+$/, 'Enter a valid stock quantity'),

  minimumStock: z
    .string()
    .trim()
    .min(1, 'Minimum stock is required')
    .regex(/^\d+$/, 'Enter a valid minimum stock quantity'),
});

export type ProductFormValues = z.infer<typeof productSchema>;
