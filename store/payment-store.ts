"use client";

import { create } from "zustand";

interface PaymentStore {
  selectedMethod: string;

  setSelectedMethod: (
    method: string
  ) => void;
}

export const usePaymentStore =
  create<PaymentStore>((set) => ({
    selectedMethod: "UPI",

    setSelectedMethod: (method) =>
      set({
        selectedMethod: method,
      }),
  }));