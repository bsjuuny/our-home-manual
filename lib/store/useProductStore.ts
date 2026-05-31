import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product } from '../types';
import { computeNextDueDate } from '../utils';
import { createSampleProducts } from '../sampleData';

interface ProductState {
  products: Product[];
  
  // Actions
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  markTaskDone: (productId: string, taskId: string) => void;
  loadSamples: () => void;
  
  // Backup & Restore
  exportData: () => string;
  importData: (jsonData: string) => void;
}

export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      products: [],

      addProduct: (product) => 
        set((state) => ({ products: [product, ...state.products] })),

      updateProduct: (updated) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === updated.id ? updated : p)),
        })),

      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      markTaskDone: (productId, taskId) =>
        set((state) => {
          const today = new Date().toISOString().split('T')[0];
          return {
            products: state.products.map((p) => {
              if (p.id !== productId) return p;
              const updatedTasks = p.maintenanceTasks.map((t) => {
                if (t.id !== taskId) return t;
                return {
                  ...t,
                  lastDoneDate: today,
                  nextDueDate: computeNextDueDate(today, t.cycleDays),
                };
              });
              return {
                ...p,
                maintenanceTasks: updatedTasks,
                updatedAt: new Date().toISOString(),
              };
            }),
          };
        }),

      loadSamples: () =>
        set((state) => {
          const samples = createSampleProducts();
          // Merge samples without duplicating by ID if somehow they match, but simple concat is fine for now
          return { products: [...state.products, ...samples] };
        }),

      exportData: () => {
        return JSON.stringify(get().products, null, 2);
      },

      importData: (jsonData) => {
        try {
          const parsed = JSON.parse(jsonData);
          if (Array.isArray(parsed)) {
            set({ products: parsed });
          }
        } catch (error) {
          console.error("Failed to import data", error);
          throw new Error("Invalid JSON format");
        }
      },
    }),
    {
      name: 'our_home_manual_storage', // localStorage key
      storage: createJSONStorage(() => localStorage),
    }
  )
);
