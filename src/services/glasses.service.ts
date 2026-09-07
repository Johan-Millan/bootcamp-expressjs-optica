import { glassesRepository } from '../repositories/glasses.repository.js';
import { categoryRepository } from '../repositories/category.repository.js';
import { AppError } from '../errors/AppError.js';
import type { CreateGlassesInput, UpdateGlassesInput } from '../schemas/glasses.schema.js';

export const glassesService = {
  async getAll(page: number, limit: number) {
    return glassesRepository.findAll(page, limit);
  },

  async getById(id: string) {
    const glasses = await glassesRepository.findById(id);
    if (!glasses) throw new AppError(404, 'Gafas no encontradas');
    return glasses;
  },

  async create(data: CreateGlassesInput) {
    // Verifica que la categoría exista antes de crear
    const category = await categoryRepository.findById(data.category);
    if (!category) throw new AppError(404, 'La categoría indicada no existe');
    return glassesRepository.create(data);
  },

  async update(id: string, data: UpdateGlassesInput) {
    if (data.category) {
      const category = await categoryRepository.findById(data.category);
      if (!category) throw new AppError(404, 'La categoría indicada no existe');
    }
    const updated = await glassesRepository.update(id, data);
    if (!updated) throw new AppError(404, 'Gafas no encontradas');
    return updated;
  },

  async delete(id: string) {
    const deleted = await glassesRepository.delete(id);
    if (!deleted) throw new AppError(404, 'Gafas no encontradas');
    return deleted;
  },
};
