"use client";

import { ShoppingCart } from "lucide-react";

import WishlistItem from "./WishlistItem";
import EmptyWishlist from "./EmptyWishlist";

import { useWishlistStore } from "@/store/wishlist-store";
import { useCartStore } from "@/store";

const WishlistTable = () => {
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
      <section className="py-12">
        <div className="mx-auto max-w-7xl animate-pulse px-4">
          <div className="mb-10 h-10 w-60 rounded bg-gray-200" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-[480px] rounded-3xl bg-gray-100"
              />
            ))}

          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return <EmptyWishlist />;
  }

  const handleAddAll = () => {
    items.forEach((item) => {
      if (!isInCart(item.id)) {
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
    <section className="py-12">

      <div className="mx-auto max-w-7xl px-4">

        {/* Header */}

        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          <div>

            <h1 className="text-4xl font-bold text-gray-900">
              My Wishlist
            </h1>

            <p className="mt-2 text-gray-500">
              {items.length}{" "}
              {items.length === 1
                ? "item saved"
                : "items saved"}
            </p>

          </div>

          <button
            onClick={handleAddAll}
            className="
              inline-flex
              items-center
              gap-3
              rounded-xl
              bg-green-700
              px-6
              py-3
              font-semibold
              text-white
              transition
              hover:bg-green-800
            "
          >
            <ShoppingCart size={20} />

            Add All To Cart
          </button>

        </div>

        {/* Grid */}

        <div
          className="
            grid
            gap-8
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >

          {items.map((item) => (

            <WishlistItem
              key={item.id}
              item={item}
            />

          ))}

        </div>

      </div>

    </section>
  );
};

export default WishlistTable;