import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';
import { CreateGlassesInput, UpdateGlassesInput } from '../schemas/glasses.schema';

function handlePrismaError(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2025') throw new AppError(404, 'Recurso no encontrado');
    if (error.code === 'P2002') throw new AppError(409, 'Ya existe un registro con ese valor');
  }
  throw error;
}

export const glassesRepository = {
  async findMany(page: number, limit: number) {
    const [data, total] = await Promise.all([
      prisma.glasses.findMany({
        skip: (page - 1) * limit,
        take: limit,
        include: { category: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.glasses.count(),
    ]);
    return { data, total };
  },

  async findById(id: string) {
    const glasses = await prisma.glasses.findUnique({ where: { id }, include: { category: true } });
    if (!glasses) throw new AppError(404, 'Recurso no encontrado');
    return glasses;
  },

  async create(input: CreateGlassesInput) {
    try {
      return await prisma.glasses.create({ data: input });
    } catch (error) {
      handlePrismaError(error);
    }
  },

  async update(id: string, input: UpdateGlassesInput) {
    try {
      return await prisma.glasses.update({ where: { id }, data: input });
    } catch (error) {
      handlePrismaError(error);
    }
  },

  async delete(id: string) {
    try {
      await prisma.glasses.delete({ where: { id } });
    } catch (error) {
      handlePrismaError(error);
    }
  },
};