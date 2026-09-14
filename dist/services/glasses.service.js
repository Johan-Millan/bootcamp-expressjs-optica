import { glassesRepository } from '../repositories/glasses.repository.js';
import { categoryRepository } from '../repositories/category.repository.js';
import { AppError } from '../errors/AppError.js';
export const glassesService = {
    async getAll(page, limit) {
        return glassesRepository.findAll(page, limit);
    },
    async getById(id) {
        const glasses = await glassesRepository.findById(id);
        if (!glasses)
            throw new AppError(404, 'Gafas no encontradas');
        return glasses;
    },
    async create(data) {
        // Verifica que la categoría exista antes de crear
        const category = await categoryRepository.findById(data.category);
        if (!category)
            throw new AppError(404, 'La categoría indicada no existe');
        return glassesRepository.create(data);
    },
    async update(id, data) {
        if (data.category) {
            const category = await categoryRepository.findById(data.category);
            if (!category)
                throw new AppError(404, 'La categoría indicada no existe');
        }
        const updated = await glassesRepository.update(id, data);
        if (!updated)
            throw new AppError(404, 'Gafas no encontradas');
        return updated;
    },
    async delete(id) {
        const deleted = await glassesRepository.delete(id);
        if (!deleted)
            throw new AppError(404, 'Gafas no encontradas');
        return deleted;
    },
};
//# sourceMappingURL=glasses.service.js.map