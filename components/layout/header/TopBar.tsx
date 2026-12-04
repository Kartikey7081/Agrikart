"use client";

import Link from "next/link";
import {
  Sprout,
  Headphones,
  Truck,
  Globe,
} from "lucide-react";

const TopBar = () => {
  return (
    <div className="bg-green-800 text-white">

      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4">

        <div className="flex items-center gap-2 text-sm">

          <Sprout
            size={15}
            className="text-green-300"
          />

          <span>
            Welcome to{" "}
            <strong>AgriKart</strong>
            {" "}— Trusted Agriculture Marketplace
          </span>

        </div>

        <div className="flex items-center gap-6 text-sm">

          <Link
            href="/support"
            className="flex items-center gap-2 transition hover:text-green-300"
          >
            <Headphones size={15} />
            Support
          </Link>

          <Link
            href="/track-order"
            className="flex items-center gap-2 transition hover:text-green-300"
          >
            <Truck size={15} />
            Track Order
          </Link>

          <Link
            href="/language"
            className="flex items-center gap-2 transition hover:text-green-300"
          >
            <Globe size={15} />
            English
          </Link>

        </div>

      </div>

    </div>
  );
};

export default TopBar;