"use client";

import Link from "next/link";
import {
  Heart,
  ShoppingCart,
  User,
  Menu,
} from "lucide-react";
import { useCartStore, useWishlistStore } from "@/store";


interface HeaderIconsProps {
  onMenuClick: () => void;
}

const HeaderIcons = ({ onMenuClick }: HeaderIconsProps) => {
   const items = useCartStore((state) => state.items);

  const hydrated = useCartStore((state) => state.hydrated);

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const wishlistItems = useWishlistStore((state) => state.items);

const wishlistHydrated = useWishlistStore(
  (state) => state.hydrated
);

const totalWishlistItems = wishlistItems.length;

  
  return (
    <div className="flex items-center gap-3">

      {/* Wishlist */}

    <Link
  href="/wishlist"
  className="relative hidden lg:flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:border-green-600 hover:bg-green-50"
>
  <Heart
    size={21}
    className="text-gray-700"
  />

  {wishlistHydrated && totalWishlistItems > 0 && (
    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white">
      {totalWishlistItems}
    </span>
  )}
</Link>

      {/* Cart */}

      <Link
        href="/cart"
        className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:border-green-600 hover:bg-green-50"
      >
        <ShoppingCart
          size={22}
          className="text-gray-700"
        />

          {hydrated && totalItems > 0 && (

          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-[11px] font-bold text-white">

            {totalItems}

          </span>

        )}
      </Link>

      {/* Login */}

      <Link
        href="/login"
        className="hidden lg:flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-800 transition-all duration-300 hover:border-green-600 hover:bg-green-50 hover:text-green-700"
      >
        <User size={20} />

        <span className="font-medium">
          Login
        </span>
      </Link>

      {/* Mobile Menu */}

      <button
        onClick={onMenuClick}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:border-green-600 hover:bg-green-50 lg:hidden"
      >
        <Menu
          size={24}
          className="text-gray-700"
        />
      </button>

    </div>
  );
};

export default HeaderIcons;