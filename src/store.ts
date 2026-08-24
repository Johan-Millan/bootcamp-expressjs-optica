import { Glasses } from './types.js';
import { CreateGlassesDto, UpdateGlassesDto } from './schemas/glasses.schema.js';

let items: Glasses[] = [
  { id: 1, name: 'Ray-Ban Aviator RB3025', brand: 'Ray-Ban', category: 'Monofocal', price: 350000, stock: 12 },
  { id: 2, name: 'Oakley Holbrook', brand: 'Oakley', category: 'Bifocal', price: 420000, stock: 8 },
  { id: 3, name: 'Vulk Progresivo Transitions', brand: 'Vulk', category: 'Progresivo', price: 610000, stock: 3 },
];

let nextId = 4;

export function getAll(): Glasses[] {
  return items;
}

export function getById(id: number): Glasses | undefined {
  return items.find((item) => item.id === id);
}

export function create(data: CreateGlassesDto): Glasses {
  const newItem: Glasses = { id: nextId++, ...data };
  items.push(newItem);
  return newItem;
}

export function update(id: number, data: UpdateGlassesDto): Glasses | undefined {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return undefined;
  items[index] = { ...items[index], ...data };
  return items[index];
}

export function remove(id: number): boolean {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return false;
  items.splice(index, 1);
  return true;
}
