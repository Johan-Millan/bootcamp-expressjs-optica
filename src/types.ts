export interface Glasses {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  stock: number;
}

export type CreateGlassesDto = Omit<Glasses, 'id'>;
export type UpdateGlassesDto = Partial<Omit<Glasses, 'id'>>;