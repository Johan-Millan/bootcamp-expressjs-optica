import type { Glasses, Report } from './types.js';

export function generateReport(items: Glasses[], category?: string): Report {
  const filtered = category
    ? items.filter((i) => i.category.toLowerCase() === category.toLowerCase())
    : items;

  if (category && filtered.length === 0) {
    const availableCategories = [...new Set(items.map((i) => i.category))];
    throw new Error(
      `No se encontraron productos en la categoría "${category}". ` +
      `Categorías disponibles: ${availableCategories.join(', ')}`
    );
  }

  const activeItems = filtered.filter((i) => i.active).length;
  const inactiveItems = filtered.length - activeItems;
  const averagePrice = filtered.reduce((sum, i) => sum + i.price, 0) / filtered.length;
  const mostExpensive = filtered.reduce((max, i) => (i.price > max.price ? i : max), filtered[0]);
  const cheapest = filtered.reduce((min, i) => (i.price < min.price ? i : min), filtered[0]);

  return {
    totalItems: filtered.length,
    activeItems,
    inactiveItems,
    averagePrice: Math.round(averagePrice * 100) / 100,
    mostExpensive,
    cheapest,
    filteredByCategory: category,
  };
}