"use client";

import Card from "@/components/ui/Card";
import Divider from "@/components/ui/Divider";
import { useCartStore } from "@/store/cart-store";
import { getCartSummary } from "@/utils/cart-calculations";

export default function CartSummary() {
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
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">
          Cart Summary
        </h3>

        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
          {summary.totalItems} Item
          {summary.totalItems !== 1 ? "s" : ""}
        </span>
      </div>

      <Divider className="my-5" />

      {items.length === 0 ? (
        <p className="py-6 text-center text-gray-500">
          Your cart is empty.
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between"
            >
              <div>
                <h4 className="font-medium">
                  {item.name}
                </h4>

                {/* <p className="text-sm text-gray-500">
                  {item.}
                </p> */}

                <p className="text-sm text-gray-500">
                  Qty {item.quantity}
                </p>
              </div>

              <div className="text-right">
                <p className="font-semibold">
                  ₹
                  {(
                    item.price * item.quantity
                  ).toLocaleString()}
                </p>

                {(item.originalPrice ?? item.price) > item.price && (
  <p className="text-xs text-gray-400 line-through">
    ₹
    {(
      (item.originalPrice ?? item.price) *
      item.quantity
    ).toLocaleString()}
  </p>
)}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}