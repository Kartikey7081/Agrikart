"use client";

import Card from "@/components/ui/Card";
import { Package } from "lucide-react";

import OrderItem from "./OrderItem";
import OrderSummary from "./OrderSummary";

import { Order } from "@/types/order";

interface OrderDetailsProps {
  order: Order;
}

export default function OrderDetails({
  order,
}: OrderDetailsProps) {
  return (
    <Card className="p-8">
      {/* Heading */}
      <div className="mb-6 flex items-center gap-3">
        <Package
          size={24}
          className="text-green-600"
        />

        <h2 className="text-2xl font-bold">
          Order Details
        </h2>
      </div>

      {/* Products */}
      <div className="divide-y">
        {order.items.map((item) => (
          <OrderItem
            key={item.id}
            image={item.image}
            name={item.name}
            packSize={item.packSize}
            quantity={item.quantity}
            price={item.price}
          />
        ))}
      </div>

      {/* Price Summary */}
      <OrderSummary
        subtotal={order.summary.subtotal}
        shipping={order.summary.shipping}
        platformFee={order.summary.platformFee}
        gst={order.summary.gst}
        grandTotal={order.summary.grandTotal}
      />
    </Card>
  );
}