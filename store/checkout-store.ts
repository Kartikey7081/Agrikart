"use client";

import { create } from "zustand";

interface CheckoutStore {
  note: string;

  setNote: (note: string) => void;

  clearCheckout: () => void;
}

export const useCheckoutStore =
  create<CheckoutStore>((set) => ({
    note: "",

    setNote: (note) =>
      set({
        note,
      }),

    clearCheckout: () =>
      set({
        note: "",
      }),
  }));