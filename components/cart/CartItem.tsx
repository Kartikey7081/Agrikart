"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";

import QuantitySelector from "./QuantitySelector";

import { CartItem as CartItemType } from "@/store/cart-store";
import { useCartStore } from "@/store";

interface CartItemProps {
  item: CartItemType;
}

const CartItem = ({ item }: CartItemProps) => {
  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );

  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );

  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );

  return (
    <div className="border-b text-black border-gray-200 py-6">

      {/* Mobile */}
      <div className="flex flex-col gap-5 lg:hidden">

        {/* Product */}
        <div className="flex gap-4">

          <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-xl border bg-white">
            <Image
              src={item.image}
              alt={item.name}
              width={70}
              height={70}
              className="object-contain"
            />
          </div>

          <div className="flex-1">

            <Link
              href={item.href}
              className="text-lg font-semibold text-gray-900"
            >
              {item.name}
            </Link>

            <p className="mt-1 text-sm text-gray-500">
              {item.brand}
            </p>

            <p className="mt-2 text-lg font-semibold">
              ₹{item.price}
            </p>

          </div>

        </div>

        {/* Bottom Row */}

        <div className="flex items-center justify-between gap-3">

          <QuantitySelector
            quantity={item.quantity}
            onIncrease={() => increaseQuantity(item.id)}
            onDecrease={() => decreaseQuantity(item.id)}
          />

          <p className="text-xl font-bold text-green-700">
            ₹{item.price * item.quantity}
          </p>

          <button
            onClick={() => removeFromCart(item.id)}
            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
          >
            <Trash2 size={20} />
          </button>

        </div>

      </div>

      {/* Desktop */}

      <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-6">

        {/* Product */}

        <div className="col-span-5 flex items-center gap-4">

          <div className="flex h-24 w-24 items-center justify-center rounded-xl border bg-white">

            <Image
              src={item.image}
              alt={item.name}
              width={80}
              height={80}
              className="object-contain"
            />

          </div>

          <div>

            <Link
              href={item.href}
              className="text-lg font-semibold text-gray-900 hover:text-green-700"
            >
              {item.name}
            </Link>

            <p className="mt-1 text-sm text-gray-500">
              {item.brand}
            </p>

          </div>

        </div>

        {/* Price */}

        <div className="col-span-2">

          <p className="text-xl font-semibold">
            ₹{item.price}
          </p>

        </div>

        {/* Quantity */}

        <div className="col-span-2">

          <QuantitySelector
            quantity={item.quantity}
            onIncrease={() => increaseQuantity(item.id)}
            onDecrease={() => decreaseQuantity(item.id)}
          />

        </div>

        {/* Total */}

        <div className="col-span-2">

          <p className="text-xl pl-8 font-bold text-green-700">
            ₹{item.price * item.quantity}
          </p>

        </div>

        {/* Delete */}

        <div className="col-span-1 flex justify-end">

          <button
            onClick={() => removeFromCart(item.id)}
            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
          >
            <Trash2 size={20} />
          </button>

        </div>

      </div>

    </div>
  );
};

export default CartItem;