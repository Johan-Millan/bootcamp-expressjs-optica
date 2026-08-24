import { Request, Response, NextFunction } from 'express';
import * as glassesService from '../services/glasses.service.js';
import {
  createGlassesSchema,
  updateGlassesSchema,
  idParamSchema,
  paginationSchema,
} from '../schemas/glasses.schema.js';
import { ErrorResponse } from '../types.js';

export const getAllGlasses = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const parsed = paginationSchema.safeParse(req.query);
    if (!parsed.success) {
      const response: ErrorResponse = {
        error: 'VALIDATION_ERROR',
        message: 'Parámetros de paginación inválidos',
        issues: parsed.error.issues,
      };
      res.status(400).json(response);
      return;
    }

    const { page, limit } = parsed.data;
    const result = glassesService.getAllGlasses(page, limit);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const getGlassById = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const parsedId = idParamSchema.safeParse(req.params);
    if (!parsedId.success) {
      const response: ErrorResponse = {
        error: 'INVALID_ID',
        message: 'El ID debe ser un número entero positivo',
        issues: parsedId.error.issues,
      };
      res.status(400).json(response);
      return;
    }

    const glass = glassesService.getGlassById(parsedId.data.id);
    res.status(200).json({ data: glass });
  } catch (err) {
    next(err);
  }
};

export const createGlass = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const parsed = createGlassesSchema.safeParse(req.body);
    if (!parsed.success) {
      const response: ErrorResponse = {
        error: 'INVALID_DATA',
        message: 'Los datos de la gafa no son válidos',
        issues: parsed.error.issues,
      };
      res.status(400).json(response);
      return;
    }

    const newGlass = glassesService.createGlass(parsed.data);
    res.status(201).json({ data: newGlass });
  } catch (err) {
    next(err);
  }
};

export const updateGlass = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const parsedId = idParamSchema.safeParse(req.params);
    if (!parsedId.success) {
      const response: ErrorResponse = {
        error: 'INVALID_ID',
        message: 'El ID debe ser un número entero positivo',
        issues: parsedId.error.issues,
      };
      res.status(400).json(response);
      return;
    }

    const parsedBody = updateGlassesSchema.safeParse(req.body);
    if (!parsedBody.success) {
      const response: ErrorResponse = {
        error: 'INVALID_DATA',
        message: 'Los datos de actualización no son válidos',
        issues: parsedBody.error.issues,
      };
      res.status(400).json(response);
      return;
    }

    const updatedGlass = glassesService.updateGlass(parsedId.data.id, parsedBody.data);
    res.status(200).json({ data: updatedGlass });
  } catch (err) {
    next(err);
  }
};

export const deleteGlass = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const parsedId = idParamSchema.safeParse(req.params);
    if (!parsedId.success) {
      const response: ErrorResponse = {
        error: 'INVALID_ID',
        message: 'El ID debe ser un número entero positivo',
        issues: parsedId.error.issues,
      };
      res.status(400).json(response);
      return;
    }

    glassesService.deleteGlass(parsedId.data.id);
    res.status(200).json({ data: { message: 'Gafa eliminada correctamente' } });
  } catch (err) {
    next(err);
  }
};
