"use client";

import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  BadgeCheck,
} from "lucide-react";

import { useCartStore } from "@/store";




const OrderSummary = () => {
  const hydrated = useCartStore((state) => state.hydrated);

  const items = useCartStore((state) => state.items);

  const subtotal = useCartStore((state) => state.getSubtotal());

  if (!hydrated) {
    return (
      <div className="sticky top-28 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

        <div className="animate-pulse space-y-4">

          <div className="h-8 w-40 rounded bg-gray-200" />

          <div className="h-4 rounded bg-gray-100" />

          <div className="h-4 rounded bg-gray-100" />

          <div className="h-4 rounded bg-gray-100" />

          <div className="h-12 rounded bg-gray-200" />

        </div>

      </div>
    );
  }

  const shipping = subtotal > 999 || subtotal === 0 ? 0 : 99;

  const savings = items.reduce((total, item) => {
    if (!item.originalPrice) return total;

    return (
      total +
      (item.originalPrice - item.price) * item.quantity
    );
  }, 0);

  const total = subtotal + shipping;

  return (
    <div className="sticky top-28 text-black rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

      <h2 className="text-2xl font-bold text-gray-900">
        Order Summary
      </h2>

      <div className="mt-6 space-y-4">

        <div className="flex justify-between">
          <span className="text-gray-600">
            Subtotal
          </span>

          <span className="font-semibold">
            ₹{subtotal}
          </span>
        </div>

        <div className="flex justify-between">

          <span className="text-gray-600">
            Savings
          </span>

          <span className="font-semibold text-green-700">
            -₹{savings}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-gray-600">
            Shipping
          </span>

          <span className="font-semibold">
            {shipping === 0 ? "FREE" : `₹${shipping}`}
          </span>

        </div>

        <hr />

        <div className="flex justify-between text-xl font-bold">

          <span>Total</span>

          <span className="text-green-700">
            ₹{total}
          </span>

        </div>

      </div>

      <Link
        href="/checkout"
        className="mt-8 flex h-14 items-center justify-center gap-3 rounded-xl bg-green-700 text-lg font-semibold text-white transition hover:bg-green-800"
      >

        Proceed To Checkout

        <ArrowRight size={20} />

      </Link>

      <div className="mt-8 space-y-4 border-t pt-6">

        <div className="flex items-center gap-3">

          <Truck
            size={20}
            className="text-green-700"
          />

          <span className="text-sm text-gray-700">
            Fast Delivery
          </span>

        </div>

        <div className="flex items-center gap-3">

          <ShieldCheck
            size={20}
            className="text-green-700"
          />

          <span className="text-sm text-gray-700">
            Secure Payment
          </span>

        </div>

        <div className="flex items-center gap-3">

          <RotateCcw
            size={20}
            className="text-green-700"
          />

          <span className="text-sm text-gray-700">
            Easy Returns
          </span>

        </div>

        <div className="flex items-center gap-3">

          <BadgeCheck
            size={20}
            className="text-green-700"
          />

          <span className="text-sm text-gray-700">
            100% Genuine Products
          </span>

        </div>

      </div>

    </div>
  );
};

export default OrderSummary;