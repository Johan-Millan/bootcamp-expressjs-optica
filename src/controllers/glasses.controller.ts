import type { Request, Response, NextFunction } from 'express';

import { glassesService } from '../services/glasses.service.js';

import {
  createGlassesSchema,
  updateGlassesSchema,
} from '../schemas/glasses.schema.js';

export const glassesController = {
  async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const glasses = await glassesService.getAll(1, 10);
      res.json(glasses);
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const glasses = await glassesService.getById(
        req.params.id as string
      );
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
      const glasses = await glassesService.update(
        req.params.id as string,
        data
      );
      res.json(glasses);
    } catch (err) {
      next(err);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await glassesService.delete(req.params.id as string);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};