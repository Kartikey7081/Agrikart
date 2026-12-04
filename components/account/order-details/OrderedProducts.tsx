"use client";

import Card from "@/components/ui/Card";

import OrderedProductCard from "./OrderedProductCard";

export default function OrderedProducts() {
  return (
    <Card className="p-6 lg:p-8">
      <h2 className="text-xl font-semibold">
        Ordered Products
      </h2>

      <div className="mt-6 space-y-5">
        <OrderedProductCard
          image="/images/products/rice-seeds.png"
          name="Premium Hybrid Rice Seeds"
          quantity={2}
          price={550}
        />

        <OrderedProductCard
          image="/images/products/fertilizer-1.png"
          name="Organic NPK Fertilizer"
          quantity={1}
          price={950}
        />

        <OrderedProductCard
          image="/images/products/pesticide-1.png"
          name="Bio Pest Control Spray"
          quantity={1}
          price={400}
        />
      </div>
    </Card>
  );
}