export interface Glasses {
  id: number;
  name: string;
  brand: string;
  category: string; // Monofocal, Bifocal, Progresivo, Contacto
  price: number;
  stock: number;
}

export type CreateGlassesDto = Omit<Glasses, 'id'>;