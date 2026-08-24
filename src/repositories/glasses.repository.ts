import * as store from '../store.js';
import { Glasses } from '../types.js';
import { CreateGlassesDto, UpdateGlassesDto } from '../schemas/glasses.schema.js';

export const getAllGlasses = (): Glasses[] => {
  return store.getAll();
};

export const getGlassById = (id: number): Glasses | undefined => {
  return store.getById(id);
};

export const createGlass = (data: CreateGlassesDto): Glasses => {
  return store.create(data);
};

export const updateGlass = (id: number, data: UpdateGlassesDto): Glasses | undefined => {
  return store.update(id, data);
};

export const deleteGlass = (id: number): boolean => {
  return store.remove(id);
};
