import { categoryRepository } from '../repositories/category.repository.js';
import { AppError } from '../errors/AppError.js';
import type { CreateCategoryInput, UpdateCategoryInput } from '../schemas/category.schema.js';

export const categoryService = {
  async getAll() {
    return categoryRepository.findAll();
  },

  async getById(id: string) {
    const category = await categoryRepository.findById(id);
    if (!category) throw new AppError(404, 'Categoría no encontrada');
    return category;
  },

  async create(data: CreateCategoryInput) {
    return categoryRepository.create(data);
  },

  async update(id: string, data: UpdateCategoryInput) {
    const updated = await categoryRepository.update(id, data);
    if (!updated) throw new AppError(404, 'Categoría no encontrada');
    return updated;
  },

  async delete(id: string) {
    const deleted = await categoryRepository.delete(id);
    if (!deleted) throw new AppError(404, 'Categoría no encontrada');
    return deleted;
  },
};
