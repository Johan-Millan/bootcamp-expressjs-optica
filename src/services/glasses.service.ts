import { glassesRepository } from '../repositories/glasses.repository';
import { CreateGlassesInput, UpdateGlassesInput } from '../schemas/glasses.schema';

export const glassesService = {
  async list(page: number, limit: number) {
    const { data, total } = await glassesRepository.findMany(page, limit);
    return { data, total, page, limit };
  },
  async getById(id: string) {
    return glassesRepository.findById(id);
  },
  async create(input: CreateGlassesInput) {
    return glassesRepository.create(input);
  },
  async update(id: string, input: UpdateGlassesInput) {
    return glassesRepository.update(id, input);
  },
  async remove(id: string) {
    return glassesRepository.delete(id);
  },
};