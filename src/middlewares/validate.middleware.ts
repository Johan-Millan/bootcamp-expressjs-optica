import { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";
import { UnprocessableEntityError } from "../utils/AppError.js";

export function validate(schema: ZodType) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const message = result.error.issues.map((i) => i.message).join(", ");
      return next(new UnprocessableEntityError(message));
    }
    req.body = result.data;
    next();
  };
}
