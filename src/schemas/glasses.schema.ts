import { z } from 'zod';

export const createGlassesSchema = z.object({
  name: z.string().min(1),
  brand: z.string().min(1),
  sku: z.string().min(1),
  price: z.number().positive(),
  stock: z.number().int().nonnegative().default(0),
  categoryId: z.string().uuid().optional(),
});

export const updateGlassesSchema = createGlassesSchema.partial();

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});

export type CreateGlassesInput = z.infer<typeof createGlassesSchema>;
export type UpdateGlassesInput = z.infer<typeof updateGlassesSchema>;