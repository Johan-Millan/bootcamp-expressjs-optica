export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "No autenticado. Token inválido o ausente.") {
    super(message, 401);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "No tienes permisos para realizar esta acción.") {
    super(message, 403);
  }
}

export class NotFoundError extends AppError {
  constructor(resource = "Recurso") {
    super(`${resource} no encontrado.`, 404);
  }
}

export class BadRequestError extends AppError {
  constructor(message = "Solicitud inválida.") {
    super(message, 400);
  }
}

export class ConflictError extends AppError {
  constructor(message = "El recurso ya existe.") {
    super(message, 409);
  }
}

export class UnprocessableEntityError extends AppError {
  constructor(message = "Datos inválidos.") {
    super(message, 422);
  }
}
