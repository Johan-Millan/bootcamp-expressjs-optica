export type GlassesCategory = 'Monofocal' | 'Bifocal' | 'Progresivo' | 'Contacto';

export interface Glasses {
  id: number;
  name: string;
  brand: string;
  category: GlassesCategory;
  price: number;
  stock: number;
}

export interface ErrorResponse {
  error: string;
  message: string;
  issues?: unknown;
}
