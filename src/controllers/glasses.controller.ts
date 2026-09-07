import type { Request, Response, NextFunction } from 'express';
import { glassesService } from '../services/glasses.service.js';
import {
  createGlassesSchema,
  updateGlassesSchema,
  paginationQuerySchema,
} from '../schemas/glasses.schema.js';

export const glassesController = {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { page, limit } = paginationQuerySchema.parse(req.query);
      const result = await glassesService.getAll(page, limit);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const glasses = await glassesService.getById(req.params.id);
      res.json(glasses);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = createGlassesSchema.parse(req.body);
      const glasses = await glassesService.create(data);
      res.status(201).json(glasses);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const data = updateGlassesSchema.parse(req.body);
      const glasses = await glassesService.update(req.params.id, data);
      res.json(glasses);
    } catch (err) {
      next(err);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await glassesService.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
