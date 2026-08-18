import * as glassesRepository from "../repositories/glasses.repository.js";
import { CreateGlassesDto, UpdateGlassesDto } from "../types.js";

export const getAllGlasses = () => {
  return glassesRepository.getAllGlasses();
};

export const getGlassById = (id: number) => {
  return glassesRepository.getGlassById(id);
};

export const createGlass = (data: CreateGlassesDto) => {
  return glassesRepository.createGlass(data);
};

export const updateGlass = (id: number, data: UpdateGlassesDto) => {
  return glassesRepository.updateGlass(id, data);
};

export const deleteGlass = (id: number) => {
  return glassesRepository.deleteGlass(id);
};