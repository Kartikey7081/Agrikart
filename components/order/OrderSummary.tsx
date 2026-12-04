"use client";

import PriceRow from "@/components/checkout/sidebar/PriceRow";

interface OrderSummaryProps {
  subtotal: number;
  shipping: number;
  platformFee: number;
  gst: number;
  grandTotal: number;
}

export default function OrderSummary({
  subtotal,
  shipping,
  platformFee,
  gst,
  grandTotal,
}: OrderSummaryProps) {
  return (
    <div className="border-t pt-6">
      <div className="ml-auto max-w-sm space-y-4">
        <PriceRow
          title="Subtotal"
          value={`₹${subtotal.toLocaleString()}`}
        />

        <PriceRow
          title="Shipping"
          value={
            shipping === 0
              ? "FREE"
              : `₹${shipping}`
          }
          valueClassName={
            shipping === 0
              ? "text-green-600"
              : ""
          }
        />

        <PriceRow
          title="Platform Fee"
          value={`₹${platformFee}`}
        />

        <PriceRow
          title="GST (5%)"
          value={`₹${gst}`}
        />

        <PriceRow
          title="Grand Total"
          value={`₹${grandTotal.toLocaleString()}`}
          highlight
          valueClassName="text-green-700"
        />
      </div>
    </div>
  );
}