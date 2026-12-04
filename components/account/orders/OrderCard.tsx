"use client";

import Card from "@/components/ui/Card";

import OrderProducts from "./OrderProducts";
import OrderStatusBadge from "./OrderStatusBadge";
import OrderActions from "./OrderActions";

import { Order } from "@/types/orders";

interface OrderCardProps {
  order: Order;
}

export default function OrderCard({
  order,
}: OrderCardProps) {
  return (
    <Card className="rounded-3xl p-6">
      {/* Header */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm text-gray-500">
            Order ID
          </p>

          <h3 className="mt-1 text-lg font-semibold">
          #{order.orderNumber}
          </h3>
        </div>

        <div>
          <p className="text-sm text-gray-500">
            Order Date
          </p>

          <p className="mt-1 font-medium">
           {order.orderDate}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">
            Total
          </p>

          <h3 className="mt-1 text-lg font-bold text-green-700">
           ₹{order.totalAmount}
          </h3>
        </div>

        <OrderStatusBadge
    status={order.status}
/>
      </div>

      {/* Products */}
      <OrderProducts
    products={order.products}
/>

      {/* Delivery Info */}
      <div className="mt-8 rounded-2xl bg-green-50 p-4">
        <p className="text-sm text-gray-500">
          Delivered To
        </p>

        <p className="mt-1 font-medium">
         {order.deliveryAddress.fullName}
        </p>

        <p className="text-sm text-gray-600">
         {order.deliveryAddress.city},{" "}
{order.deliveryAddress.state}
        </p>
      </div>

      {/* Actions */}
      <OrderActions
        orderId={order.orderNumber}
      />
    </Card>
  );
}