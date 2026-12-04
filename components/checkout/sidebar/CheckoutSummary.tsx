"use client";

import Card from "@/components/ui/Card";
import Divider from "@/components/ui/Divider";

import { useCartStore } from "@/store/cart-store";
import { getCartSummary } from "@/utils/cart-calculations";

import PriceRow from "./PriceRow";

export default function CheckoutSummary() {
  const hydrated = useCartStore(
    (state) => state.hydrated
  );

  const items = useCartStore(
    (state) => state.items
  );

  if (!hydrated) return null;

  const summary = getCartSummary(items);

  return (
    <Card className="p-6">
      <h3 className="text-xl font-bold">
        Order Summary
      </h3>

      <div className="mt-6 space-y-4">
        <PriceRow
          title="Subtotal"
          value={`₹${summary.subtotal.toLocaleString()}`}
        />

        {summary.savings > 0 && (
          <PriceRow
            title="Savings"
            value={`-₹${summary.savings.toLocaleString()}`}
            valueClassName="text-green-600"
          />
        )}

        <PriceRow
          title="Shipping"
          value={
            summary.shipping === 0
              ? "FREE"
              : `₹${summary.shipping}`
          }
        />

        <PriceRow
          title="Platform Fee"
          value={`₹${summary.platformFee}`}
        />

        <PriceRow
          title="GST (5%)"
          value={`₹${summary.gst}`}
        />

        {summary.discount > 0 && (
          <PriceRow
            title="Coupon Discount"
            value={`-₹${summary.discount}`}
            valueClassName="text-green-600"
          />
        )}

        <Divider />

        <PriceRow
          title="Grand Total"
          value={`₹${summary.grandTotal.toLocaleString()}`}
          highlight
        />

        {summary.freeShipping && (
          <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
            🎉 You have unlocked FREE shipping!
          </p>
        )}
      </div>
    </Card>
  );
}