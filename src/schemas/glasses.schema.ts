import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createGlassesSchema = z.object({
  name: z.string().trim().min(2).max(100),
  brand: z.string().trim().min(1).max(60),
  category: z.string().regex(objectIdRegex, 'ID de categoría inválido'),
  price: z.number().min(0),
  stock: z.number().int().min(0).default(0),
  material: z.enum(['acetato', 'metal', 'titanio', 'tr90', 'otro']).optional(),
});

export const updateGlassesSchema = createGlassesSchema.partial();

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export type CreateGlassesInput = z.infer<typeof createGlassesSchema>;
export type UpdateGlassesInput = z.infer<typeof updateGlassesSchema>;
