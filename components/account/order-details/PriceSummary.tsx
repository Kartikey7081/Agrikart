"use client";

import Card from "@/components/ui/Card";
import PriceRow from "@/components/ui/PriceRow";

export default function PriceSummary() {
  return (
    <Card className="p-6 lg:p-8">
      <h2 className="text-xl font-semibold">
        Price Summary
      </h2>

      <div className="mt-6 space-y-4">
        <PriceRow
          label="Subtotal"
          value="₹2,200"
        />

        <PriceRow
          label="Delivery Charges"
          value="₹80"
        />

        <PriceRow
          label="Discount"
          value="-₹200"
          isDiscount
        />

        <PriceRow
          label="Coupon Discount"
          value="-₹100"
          isDiscount
        />

        <PriceRow
          label="Grand Total"
          value="₹1,980"
          isTotal
        />
      </div>
    </Card>
  );
}