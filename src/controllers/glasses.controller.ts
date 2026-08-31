import { Request, Response, NextFunction } from 'express';
import { glassesService } from '../services/glasses.service';
import { createGlassesSchema, updateGlassesSchema, paginationSchema } from '../schemas/glasses.schema';

export const glassesController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { page, limit } = paginationSchema.parse(req.query);
      res.status(200).json(await glassesService.list(page, limit));
    } catch (error) { next(error); }
  },
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      res.status(200).json(await glassesService.getById(req.params.id));
    } catch (error) { next(error); }
  },
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const input = createGlassesSchema.parse(req.body);
      res.status(201).json(await glassesService.create(input));
    } catch (error) { next(error); }
  },
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const input = updateGlassesSchema.parse(req.body);
      res.status(200).json(await glassesService.update(req.params.id, input));
    } catch (error) { next(error); }
  },
  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await glassesService.remove(req.params.id);
      res.status(204).send();
    } catch (error) { next(error); }
  },
};