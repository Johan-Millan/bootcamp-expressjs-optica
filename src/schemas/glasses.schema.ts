import { z } from "zod";

export const createGlassesSchema = z.object({
  name: z.string().min(2),
  brand: z.string().min(1),
  category: z.string().min(1, "El id de categoría es obligatorio"),
  price: z.number().positive(),
  stock: z.number().int().nonnegative().default(0),
});

export const updateGlassesSchema = createGlassesSchema.partial();

export type CreateGlassesInput = z.infer<typeof createGlassesSchema>;
export type UpdateGlassesInput = z.infer<typeof updateGlassesSchema>;
