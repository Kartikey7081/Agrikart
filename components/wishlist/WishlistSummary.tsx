"use client";

import {
  Heart,
  ShoppingCart,
  Package,
  CheckCircle,
} from "lucide-react";

import { useWishlistStore } from "@/store/wishlist-store";
import { useCartStore } from "@/store";

const WishlistSummary = () => {
  const hydrated = useWishlistStore(
    (state) => state.hydrated
  );

  const items = useWishlistStore(
    (state) => state.items
  );

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const isInCart = useCartStore(
    (state) => state.isInCart
  );

  if (!hydrated) {
    return (
      <div className="rounded-3xl border bg-white p-6 shadow-sm">
        Loading...
      </div>
    );
  }

  const availableProducts = items.filter(
    (item) => item.inStock
  ).length;

  const outOfStockProducts =
    items.length - availableProducts;

  const handleAddAll = () => {
    items.forEach((item) => {
      if (
        item.inStock &&
        !isInCart(item.id)
      ) {
        addToCart({
          id: item.id,
          name: item.name,
          image: item.image,
          href: item.href,
          brand: item.brand,
          price: item.price,
          originalPrice: item.originalPrice,
        });
      }
    });
  };

  return (
    <div
      className="
        sticky
        top-28
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-6
        shadow-sm
        text-black
      "
    >
      <h2 className="text-2xl font-bold text-gray-900">
        Wishlist Summary
      </h2>

      <div className="mt-8 space-y-5">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <Heart
              size={20}
              className="text-red-500"
            />

            <span>Total Items</span>

          </div>

          <span className="font-bold">
            {items.length}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <Package
              size={20}
              className="text-green-700"
            />

            <span>Available</span>

          </div>

          <span className="font-bold text-green-700">
            {availableProducts}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <CheckCircle
              size={20}
              className="text-gray-500"
            />

            <span>Out Of Stock</span>

          </div>

          <span className="font-bold">
            {outOfStockProducts}
          </span>

        </div>

      </div>

      <button
        onClick={handleAddAll}
        className="
          mt-8
          flex
          h-14
          w-full
          items-center
          justify-center
          gap-3
          rounded-xl
          bg-green-700
          text-lg
          font-semibold
          text-white
          transition
          hover:bg-green-800
        "
      >
        <ShoppingCart size={20} />

        Add All To Cart
      </button>

      <div className="mt-8 border-t pt-6">

        <div className="space-y-4">

          <div className="flex items-center gap-3">

            <CheckCircle
              size={18}
              className="text-green-700"
            />

            <span className="text-sm text-gray-700">
              Save products for later
            </span>

          </div>

          <div className="flex items-center gap-3">

            <CheckCircle
              size={18}
              className="text-green-700"
            />

            <span className="text-sm text-gray-700">
              One-click Add to Cart
            </span>

          </div>

          <div className="flex items-center gap-3">

            <CheckCircle
              size={18}
              className="text-green-700"
            />

            <span className="text-sm text-gray-700">
              Persistent across sessions
            </span>

          </div>

        </div>

      </div>

    </div>
  );
};

export default WishlistSummary;