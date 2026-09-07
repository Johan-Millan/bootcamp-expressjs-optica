import mongoose from 'mongoose';
import { Glasses, type IGlasses } from '../models/glasses.model.js';
import { AppError } from '../errors/AppError.js';
import type { CreateGlassesInput, UpdateGlassesInput } from '../schemas/glasses.schema.js';

interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

export const glassesRepository = {
  async findAll(page: number, limit: number): Promise<PaginatedResult<IGlasses>> {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      Glasses.find().populate('category').skip(skip).limit(limit).lean(),
      Glasses.countDocuments(),
    ]);

    return {
      data,
      total,
      page,
      totalPages: Math.ceil(total / limit) || 1,
    };
  },

  async findById(id: string): Promise<IGlasses | null> {
    try {
      return await Glasses.findById(id).populate('category').lean();
    } catch (err) {
      if (err instanceof mongoose.Error.CastError) {
        throw new AppError(400, 'ID de gafas inválido');
      }
      throw err;
    }
  },

  async create(data: CreateGlassesInput): Promise<IGlasses> {
    try {
      const created = await Glasses.create(data);
      return created.populate('category');
    } catch (err: any) {
      if (err instanceof mongoose.Error.CastError) {
        throw new AppError(400, 'ID de categoría inválido');
      }
      if (err.code === 11000) {
        throw new AppError(409, 'Ya existe un producto con ese valor único');
      }
      throw err;
    }
  },

  async update(id: string, data: UpdateGlassesInput): Promise<IGlasses | null> {
    try {
      return await Glasses.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      })
        .populate('category')
        .lean();
    } catch (err: any) {
      if (err instanceof mongoose.Error.CastError) {
        throw new AppError(400, 'ID inválido');
      }
      if (err.code === 11000) {
        throw new AppError(409, 'Ya existe un producto con ese valor único');
      }
      throw err;
    }
  },

  async delete(id: string): Promise<IGlasses | null> {
    try {
      return await Glasses.findByIdAndDelete(id).lean();
    } catch (err) {
      if (err instanceof mongoose.Error.CastError) {
        throw new AppError(400, 'ID de gafas inválido');
      }
      throw err;
    }
  },
};
