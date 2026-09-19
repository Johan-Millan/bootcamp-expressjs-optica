import { Request, Response, NextFunction } from "express";
import * as glassesService from "../services/glasses.service.js";
import { UnauthorizedError } from "../utils/AppError.js";

export async function getGlasses(_req: Request, res: Response, next: NextFunction) {
  try {
    const items = await glassesService.listGlasses();
    res.json({ status: "success", results: items.length, data: items });
  } catch (err) {
    next(err);
  }
}

export async function getGlassesById(req: Request, res: Response, next: NextFunction) {
  try {
    const item = await glassesService.getGlassesById(req.params.id as string);
    res.json({ status: "success", data: item });
  } catch (err) {
    next(err);
  }
}

export async function createGlasses(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.user) throw new UnauthorizedError();
    const item = await glassesService.createGlasses(req.body, req.user.id);
    res.status(201).json({ status: "success", data: item });
  } catch (err) {
    next(err);
  }
}

export async function updateGlasses(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.user) throw new UnauthorizedError();
    const item = await glassesService.updateGlasses(req.params.id as string, req.body, req.user);
    res.json({ status: "success", data: item });
  } catch (err) {
    next(err);
  }
}

export async function deleteGlasses(req: Request, res: Response, next: NextFunction) {
  try {
    await glassesService.deleteGlasses(req.params.id as string);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
