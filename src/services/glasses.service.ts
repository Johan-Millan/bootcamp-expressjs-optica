import * as glassesRepository from '../repositories/glasses.repository.js';
import { AppError } from '../errors/AppError.js';
import { CreateGlassesDto, UpdateGlassesDto } from '../schemas/glasses.schema.js';

export const getAllGlasses = (page: number, limit: number) => {
  const all = glassesRepository.getAllGlasses();
  const total = all.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);

  return { data, total, page, limit, totalPages };
};

export const getGlassById = (id: number) => {
  const glass = glassesRepository.getGlassById(id);
  if (!glass) {
    throw new AppError(404, 'Gafa no encontrada');
  }
  return glass;
};

export const createGlass = (data: CreateGlassesDto) => {
  return glassesRepository.createGlass(data);
};

export const updateGlass = (id: number, data: UpdateGlassesDto) => {
  const updated = glassesRepository.updateGlass(id, data);
  if (!updated) {
    throw new AppError(404, 'Gafa no encontrada');
  }
  return updated;
};

export const deleteGlass = (id: number): void => {
  const deleted = glassesRepository.deleteGlass(id);
  if (!deleted) {
    throw new AppError(404, 'Gafa no encontrada');
  }
};
