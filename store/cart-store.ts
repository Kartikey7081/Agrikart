"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartProduct {
  id: number;
  name: string;
  image: string;
  href: string;
  brand: string;
  price: number;
  originalPrice?: number;
}

export interface CartItem extends CartProduct {
  quantity: number;
}

interface CartStore {
  items: CartItem[];

  hydrated: boolean;

  setHydrated: (value: boolean) => void;

  addToCart: (product: CartProduct) => void;

  removeFromCart: (id: number) => void;

  increaseQuantity: (id: number) => void;

  decreaseQuantity: (id: number) => void;

  clearCart: () => void;

  isInCart: (id: number) => boolean;

  getTotalItems: () => number;

  getSubtotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      hydrated: false,

      setHydrated: (value) =>
        set({
          hydrated: value,
        }),

      addToCart: (product) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.id === product.id
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? {
                      ...item,
                      quantity: item.quantity + 1,
                    }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                ...product,
                quantity: 1,
              },
            ],
          };
        }),

      removeFromCart: (id) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.id !== id
          ),
        })),

      increaseQuantity: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                }
              : item
          ),
        })),

      decreaseQuantity: (id) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === id
                ? {
                    ...item,
                    quantity: item.quantity - 1,
                  }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      clearCart: () =>
        set({
          items: [],
        }),

      isInCart: (id) =>
        get().items.some(
          (item) => item.id === id
        ),

      getTotalItems: () =>
        get().items.reduce(
          (total, item) => total + item.quantity,
          0
        ),

      getSubtotal: () =>
        get().items.reduce(
          (total, item) =>
            total + item.price * item.quantity,
          0
        ),
    }),

    {
      name: "agrikart-cart",

      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);