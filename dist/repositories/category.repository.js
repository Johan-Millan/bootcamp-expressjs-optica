import mongoose from 'mongoose';
import { Category } from '../models/category.model.js';
import { AppError } from '../errors/AppError.js';
export const categoryRepository = {
    async findAll() {
        return Category.find().lean();
    },
    async findById(id) {
        try {
            return await Category.findById(id).lean();
        }
        catch (err) {
            if (err instanceof mongoose.Error.CastError) {
                throw new AppError(400, 'ID de categoría inválido');
            }
            throw err;
        }
    },
    async create(data) {
        try {
            return await Category.create(data);
        }
        catch (err) {
            if (err.code === 11000) {
                throw new AppError(409, 'Ya existe una categoría con ese nombre');
            }
            throw err;
        }
    },
    async update(id, data) {
        try {
            return await Category.findByIdAndUpdate(id, data, {
                new: true,
                runValidators: true,
            }).lean();
        }
        catch (err) {
            if (err instanceof mongoose.Error.CastError) {
                throw new AppError(400, 'ID de categoría inválido');
            }
            if (err.code === 11000) {
                throw new AppError(409, 'Ya existe una categoría con ese nombre');
            }
            throw err;
        }
    },
    async delete(id) {
        try {
            return await Category.findByIdAndDelete(id).lean();
        }
        catch (err) {
            if (err instanceof mongoose.Error.CastError) {
                throw new AppError(400, 'ID de categoría inválido');
            }
            throw err;
        }
    },
};
//# sourceMappingURL=category.repository.js.map