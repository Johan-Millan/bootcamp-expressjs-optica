import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { logger } from "../utils/logger.js";

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    logger.warn(`${req.method} ${req.originalUrl} -> ${err.statusCode}: ${err.message}`);
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  // Error no controlado (bug, fallo de DB, etc.)
  logger.error(`${req.method} ${req.originalUrl} -> 500: ${(err as Error)?.message}`);
  if (process.env.NODE_ENV !== "production") {
    logger.error((err as Error)?.stack || "sin stack disponible");
  }

  // Nunca se expone el stack trace ni detalles internos al cliente
  return res.status(500).json({
    status: "error",
    message: "Error interno del servidor.",
  });
}

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({ status: "error", message: `Ruta ${req.originalUrl} no encontrada.` });
}
