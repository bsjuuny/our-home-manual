import type { Product } from './types';

const KEY = 'our_home_manual_products';

export function getProducts(): Product[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]');
  } catch { return []; }
}

export function saveProducts(products: Product[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(products));
}

export function addProduct(product: Product): void {
  saveProducts([product, ...getProducts()]);
}

export function updateProduct(updated: Product): void {
  saveProducts(getProducts().map(p => p.id === updated.id ? updated : p));
}

export function deleteProduct(id: string): void {
  saveProducts(getProducts().filter(p => p.id !== id));
}
