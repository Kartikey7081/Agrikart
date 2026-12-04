"use client";

import Link from "next/link";
import { ChevronRight, Heart } from "lucide-react";

const Breadcrumb = () => {
  return (
    <section className="border-b border-gray-200 bg-white">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5">

        {/* Left */}

        <div>

          <div className="flex items-center gap-2 text-sm text-gray-500">

            <Link
              href="/"
              className="transition hover:text-green-700"
            >
              Home
            </Link>

            <ChevronRight size={15} />

            <span className="font-medium text-green-700">
              Wishlist
            </span>

          </div>

          <h1 className="mt-3 text-4xl font-bold text-gray-900">
            My Wishlist
          </h1>

          <p className="mt-2 text-gray-600">
            Save your favourite products and shop them anytime.
          </p>

        </div>

        {/* Right */}

        <div className="hidden md:flex h-20 w-20 items-center justify-center rounded-full bg-green-100">

          <Heart
            size={36}
            className="fill-green-700 text-green-700"
          />

        </div>

      </div>

    </section>
  );
};

export default Breadcrumb;