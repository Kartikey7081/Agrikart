"use client";

import Logo from "./Logo";
import HeaderSearch from "./HeaderSearch";
import DeliveryLocation from "./DeliveryLocation"
import { useCartStore } from "@/store";;

import {
  ShoppingCart,
  Menu,
} from "lucide-react";

import Link from "next/link";

interface MobileHeaderProps {
  onMenuClick: () => void;
}

const MobileHeader = ({
  onMenuClick,
}: MobileHeaderProps) => {

   const items = useCartStore((state) => state.items);
  
    const hydrated = useCartStore((state) => state.hydrated);
  
    const totalItems = items.reduce(
      (total, item) => total + item.quantity,
      0
    );
  return (
    <header className="border-b bg-white lg:hidden">

      {/* Top Row */}

      <div className="flex items-center justify-between px-4 py-3">

        <Logo />

        <div className="flex items-center gap-2">

          {/* Cart */}

          <Link
            href="/cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200"
          >
            <ShoppingCart size={22} />

             {hydrated && totalItems > 0 && (

          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-[11px] font-bold text-white">

            {totalItems}

          </span>

        )}

          </Link>

          {/* Menu */}

          <button
            onClick={onMenuClick}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200"
          >
            <Menu size={24} />
          </button>

        </div>

      </div>

      {/* Search */}

      <div className="px-4 pb-3">
        <HeaderSearch />
      </div>

      {/* Location */}

      <div className="border-t px-4 py-2">
        <DeliveryLocation />
      </div>

    </header>
  );
};

export default MobileHeader;