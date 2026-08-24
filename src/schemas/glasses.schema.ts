import { z } from 'zod';

export const categoryEnum = z.enum(['Monofocal', 'Bifocal', 'Progresivo', 'Contacto']);

export const createGlassesSchema = z.object({
  name: z.string().min(1, 'El nombre es obligatorio').trim(),
  brand: z.string().min(1, 'La marca es obligatoria').trim(),
  category: categoryEnum,
  price: z.number().positive('El precio debe ser mayor a 0'),
  stock: z.number().int().nonnegative('El stock no puede ser negativo').default(0),
});

export const updateGlassesSchema = createGlassesSchema.partial();

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive('El id debe ser un entero positivo'),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});

export type CreateGlassesDto = z.infer<typeof createGlassesSchema>;
export type UpdateGlassesDto = z.infer<typeof updateGlassesSchema>;
