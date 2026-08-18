import { Request, Response } from "express";
import * as glassesService from "../services/glasses.service.js";

export const getAllGlasses = (req: Request, res: Response) => {
  const glasses = glassesService.getAllGlasses();

  res.status(200).json({
    data: glasses,
    total: glasses.length,
    page: 1,
    limit: glasses.length,
  });
};

export const getGlassById = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: "INVALID_ID",
      message: "El ID debe ser un número",
    });
  }

  const glass = glassesService.getGlassById(id);

  if (!glass) {
    return res.status(404).json({
      error: "GLASS_NOT_FOUND",
      message: "Gafa no encontrada",
    });
  }

  return res.status(200).json({ data: glass });
};

export const createGlass = (req: Request, res: Response) => {
  const data = req.body;

  if (
    !data.name ||
    !data.brand ||
    !data.category ||
    data.price === undefined ||
    data.stock === undefined
  ) {
    return res.status(400).json({
      error: "INVALID_DATA",
      message: "Todos los datos de la gafa son obligatorios",
    });
  }

  const newGlass = glassesService.createGlass(data);
  return res.status(201).json({ data: newGlass });
};

export const updateGlass = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: "INVALID_ID",
      message: "El ID debe ser un número",
    });
  }

  const updatedGlass = glassesService.updateGlass(id, req.body);

  if (!updatedGlass) {
    return res.status(404).json({
      error: "GLASS_NOT_FOUND",
      message: "Gafa no encontrada",
    });
  }

  return res.status(200).json({ data: updatedGlass });
};

export const deleteGlass = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: "INVALID_ID",
      message: "El ID debe ser un número",
    });
  }

  const deleted = glassesService.deleteGlass(id);

  if (!deleted) {
    return res.status(404).json({
      error: "GLASS_NOT_FOUND",
      message: "Gafa no encontrada",
    });
  }

  return res.status(200).json({ data: { message: "Gafa eliminada correctamente" } });
};