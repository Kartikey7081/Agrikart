"use client";

import CartItem from "./CartItem";
import { useCartStore } from "@/store";

const CartTable = () => {
  const hydrated = useCartStore((state) => state.hydrated);

  const items = useCartStore((state) => state.items);

  if (!hydrated) {
    return (
      <div className="rounded-3xl border border-gray-200 bg-white p-10 text-center">
        Loading...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-gray-200 bg-white p-16 text-center">

        <h2 className="text-3xl font-bold text-gray-900">
          Your Cart is Empty
        </h2>

        <p className="mt-3 text-gray-500">
          Add some products to continue shopping.
        </p>

      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white shadow-sm">

      <div className="border-b border-gray-200 p-6">

        <h2 className="text-3xl font-bold text-gray-900">
          Shopping Cart
        </h2>

      </div>

      <div className="p-6">

        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
          />
        ))}

      </div>

    </div>
  );
};

export default CartTable;