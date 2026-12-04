"use client";

import Image from "next/image";

interface OrderItemProps {
  image: string;
  name: string;
  packSize: string;
  quantity: number;
  price: number;
}

export default function OrderItem({
  image,
  name,
  packSize,
  quantity,
  price,
}: OrderItemProps) {
  return (
    <div className="flex items-center gap-4 py-5">
      {/* Product Image */}
      <div className="relative h-20 w-20 overflow-hidden rounded-xl border bg-white">
        <Image
          src={image}
          alt={name}
          fill
          className="object-contain p-2"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900">
          {name}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          Pack Size : {packSize}
        </p>
      </div>

      {/* Quantity */}
      <div className="w-24 text-center">
        <p className="text-gray-500">Qty</p>

        <p className="mt-1 font-semibold">
          {quantity}
        </p>
      </div>

      {/* Price */}
      <div className="w-28 text-right">
        <p className="text-xl font-bold">
          ₹{price.toLocaleString()}
        </p>
      </div>
    </div>
  );
}