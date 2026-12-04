"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { WishlistItem } from "@/types/wishlist";

interface WishlistStore {
  items: WishlistItem[];

  hydrated: boolean;

  setHydrated: (value: boolean) => void;

  addToWishlist: (product: WishlistItem) => void;

  removeFromWishlist: (id: number) => void;

  clearWishlist: () => void;
    getTotalWishlistItems: () => number;


  isInWishlist: (id: number) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      hydrated: false,

      setHydrated: (value) =>
        set({
          hydrated: value,
        }),

      addToWishlist: (product) =>
        set((state) => {
          const exists = state.items.some(
            (item) => item.id === product.id
          );
 
          if (exists) {
            return state;
          }

          return {
            items: [...state.items, product],
          };
        }),

      removeFromWishlist: (id) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.id !== id
          ),
        })),

      clearWishlist: () =>
        set({
          items: [],
        }),

       getTotalWishlistItems: () => get().items.length,

      isInWishlist: (id) =>
        get().items.some(
          (item) => item.id === id
        ),
    }),
    {
      name: "agrikart-wishlist",

      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);