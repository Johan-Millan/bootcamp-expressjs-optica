import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../errors/AppError.js';
import { logger } from '../config/logger.js';
import { ErrorResponse } from '../types.js';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction): void {
  if (err instanceof ZodError) {
    const response: ErrorResponse = {
      error: 'VALIDATION_ERROR',
      message: 'Los datos enviados no son válidos',
      issues: err.issues,
    };
    res.status(400).json(response);
    return;
  }

  if (err instanceof AppError) {
    logger.warn(`AppError ${err.statusCode}: ${err.message}`);
    const response: ErrorResponse = {
      error: 'GLASS_NOT_FOUND',
      message: err.message,
    };
    res.status(err.statusCode).json(response);
    return;
  }

  const message = err instanceof Error ? err.message : 'Error interno del servidor';
  const stack = err instanceof Error ? err.stack : undefined;

  logger.error(`Error no controlado: ${message}${stack ? `\n${stack}` : ''}`);

  const response: ErrorResponse = {
    error: 'INTERNAL_ERROR',
    message: isProdMessage(message),
  };

  if (process.env.NODE_ENV !== 'production' && stack) {
    (response as ErrorResponse & { stack?: string }).stack = stack;
  }

  res.status(500).json(response);
}

function isProdMessage(message: string): string {
  return process.env.NODE_ENV === 'production' ? 'Ocurrió un error inesperado' : message;
}
