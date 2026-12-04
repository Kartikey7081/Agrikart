"use client";

import { orders } from "@/data/orders";

import OrderCard from "./OrderCard";

export default function OrdersList() {
  return (
    <div className="space-y-6">
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
        />
      ))}
    </div>
  );
}