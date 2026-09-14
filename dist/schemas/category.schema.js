import { z } from 'zod';
export const createCategorySchema = z.object({
    name: z.string().trim().min(2).max(60),
    description: z.string().trim().max(300).optional(),
});
export const updateCategorySchema = createCategorySchema.partial();
//# sourceMappingURL=category.schema.js.map