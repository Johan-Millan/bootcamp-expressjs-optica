import mongoose from 'mongoose';
import { Category, type ICategory } from '../models/category.model.js';
import { AppError } from '../errors/AppError.js';
import type { CreateCategoryInput, UpdateCategoryInput } from '../schemas/category.schema.js';

export const categoryRepository = {
  async findAll(): Promise<ICategory[]> {
    return Category.find().lean();
  },

  async findById(id: string): Promise<ICategory | null> {
    try {
      return await Category.findById(id).lean();
    } catch (err) {
      if (err instanceof mongoose.Error.CastError) {
        throw new AppError(400, 'ID de categoría inválido');
      }
      throw err;
    }
  },

  async create(data: CreateCategoryInput): Promise<ICategory> {
    try {
      return await Category.create(data);
    } catch (err: any) {
      if (err.code === 11000) {
        throw new AppError(409, 'Ya existe una categoría con ese nombre');
      }
      throw err;
    }
  },

  async update(id: string, data: UpdateCategoryInput): Promise<ICategory | null> {
    try {
      return await Category.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      }).lean();
    } catch (err: any) {
      if (err instanceof mongoose.Error.CastError) {
        throw new AppError(400, 'ID de categoría inválido');
      }
      if (err.code === 11000) {
        throw new AppError(409, 'Ya existe una categoría con ese nombre');
      }
      throw err;
    }
  },

  async delete(id: string): Promise<ICategory | null> {
    try {
      return await Category.findByIdAndDelete(id).lean();
    } catch (err) {
      if (err instanceof mongoose.Error.CastError) {
        throw new AppError(400, 'ID de categoría inválido');
      }
      throw err;
    }
  },
};
