import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError.js';
import { verifyAccessToken } from '../utils/jwt.js';

export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const token = req.cookies?.accessToken;

  if (!token) {
    throw new AppError(401, 'No autenticado');
  }

  try {
    req.user = verifyAccessToken(token);
    next();
  } catch {
    throw new AppError(401, 'Token inválido o expirado');
  }
}