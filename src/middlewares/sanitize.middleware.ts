import { Request, Response, NextFunction } from "express";

function stripKeys(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(stripKeys);
  if (obj && typeof obj === "object") {
    const clean: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
      if (key.startsWith("$") || key.includes(".")) continue;
      clean[key] = stripKeys(value);
    }
    return clean;
  }
  return obj;
}

function mutateInPlace(target: Record<string, unknown>) {
  const cleaned = stripKeys(target) as Record<string, unknown>;
  for (const key of Object.keys(target)) delete target[key];
  Object.assign(target, cleaned);
}

export function sanitizeInputs(req: Request, _res: Response, next: NextFunction) {
  if (req.body && typeof req.body === "object") req.body = stripKeys(req.body);
  if (req.params && typeof req.params === "object") mutateInPlace(req.params as Record<string, unknown>);
  if (req.query && typeof req.query === "object") mutateInPlace(req.query as Record<string, unknown>);
  next();
}