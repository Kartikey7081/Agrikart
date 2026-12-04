"use client";

import { create } from "zustand";

interface CouponStore {
  coupon?: string;

  discount: number;

  applyCoupon: (
    code: string,
    amount: number
  ) => void;

  removeCoupon: () => void;
}

export const useCouponStore =
  create<CouponStore>((set) => ({
    coupon: undefined,

    discount: 0,

    applyCoupon: (code, amount) =>
      set({
        coupon: code,
        discount: amount,
      }),

    removeCoupon: () =>
      set({
        coupon: undefined,
        discount: 0,
      }),
  }));