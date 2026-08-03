export interface Glasses {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  active: boolean;
  requiresPrescription: boolean;
}

export interface Report {
  totalItems: number;
  activeItems: number;
  inactiveItems: number;
  averagePrice: number;
  mostExpensive: Glasses;
  cheapest: Glasses;
  filteredByCategory?: string;
}
