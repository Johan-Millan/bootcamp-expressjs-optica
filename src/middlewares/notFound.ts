import { Request, Response, NextFunction } from 'express';
import { ErrorResponse } from '../types.js';

export function notFound(req: Request, res: Response, _next: NextFunction): void {
  const response: ErrorResponse = {
    error: 'ROUTE_NOT_FOUND',
    message: `Ruta ${req.originalUrl} no encontrada`,
  };
  res.status(404).json(response);
}
