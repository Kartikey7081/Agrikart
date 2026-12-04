"use client";

import { ShoppingCart } from "lucide-react";

import WishlistItem from "@/components/wishlist/WishlistItem";
import EmptyWishlist from "@/components/wishlist/EmptyWishlist";
import AccountSidebar from "@/components/Sidebar/AccountSidebar";

import { useWishlistStore } from "@/store/wishlist-store";
import { useCartStore } from "@/store";

const WishlistTable = () => {
  const hydrated = useWishlistStore((state) => state.hydrated);
  const items = useWishlistStore((state) => state.items);

  const addToCart = useCartStore((state) => state.addToCart);
  const isInCart = useCartStore((state) => state.isInCart);

  if (!hydrated) {
    return (
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
            {/* Sidebar */}
            <aside className="lg:sticky lg:top-6 lg:self-start">
              <AccountSidebar />
            </aside>

            {/* Skeleton */}
            <div className="animate-pulse">
              <div className="mb-8 h-10 w-56 rounded bg-gray-200" />

              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-[420px] rounded-2xl bg-gray-200"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
            <aside className="lg:sticky lg:top-6 lg:self-start">
              <AccountSidebar />
            </aside>

            <EmptyWishlist />
          </div>
        </div>
      </section>
    );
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
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-6 lg:self-start">
            <AccountSidebar />
          </aside>

          {/* Wishlist Content */}
          <div>
            {/* Header */}
            <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  My Wishlist
                </h1>

                <p className="mt-1 text-gray-500">
                  {items.length}{" "}
                  {items.length === 1 ? "item saved" : "items saved"}
                </p>
              </div>

              <button
                onClick={handleAddAll}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
              >
                <ShoppingCart size={18} />
                Add All To Cart
              </button>
            </div>

            {/* Products */}
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <WishlistItem
                  key={item.id}
                  item={item}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WishlistTable;