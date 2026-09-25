import { Request, Response, NextFunction } from "express";
import { UnauthorizedError, ForbiddenError } from "../utils/AppError.js";
import type { UserRole } from "../utils/jwt.js";

/**
 * requireRole('admin') -> solo admin
 * requireRole('admin', 'user') -> admin o user (cualquiera autenticado con esos roles)
 * Debe usarse SIEMPRE después de authMiddleware.
 */
export function requireRole(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new UnauthorizedError());
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new ForbiddenError(`Rol '${req.user.role}' no autorizado. Se requiere: ${roles.join(" o ")}.`)
      );
    }

    next();
  };
}
