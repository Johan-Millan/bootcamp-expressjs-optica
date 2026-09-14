import { categoryRepository } from '../repositories/category.repository.js';
import { AppError } from '../errors/AppError.js';
export const categoryService = {
    async getAll() {
        return categoryRepository.findAll();
    },
    async getById(id) {
        const category = await categoryRepository.findById(id);
        if (!category)
            throw new AppError(404, 'Categoría no encontrada');
        return category;
    },
    async create(data) {
        return categoryRepository.create(data);
    },
    async update(id, data) {
        const updated = await categoryRepository.update(id, data);
        if (!updated)
            throw new AppError(404, 'Categoría no encontrada');
        return updated;
    },
    async delete(id) {
        const deleted = await categoryRepository.delete(id);
        if (!deleted)
            throw new AppError(404, 'Categoría no encontrada');
        return deleted;
    },
};
//# sourceMappingURL=category.service.js.map