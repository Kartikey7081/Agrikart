"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";

const EmptyWishlist = () => {
  return (
    <section className="py-20">

      <div className="mx-auto max-w-3xl px-4">

        <div
          className="
            rounded-3xl
            border
            border-gray-200
            bg-white
            px-8
            py-16
            text-center
            shadow-sm
          "
        >

          {/* Illustration */}

          <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-green-50">

            <Image
              src="/images/wishlist/empty-wishlist.png"
              alt="Empty Wishlist"
              width={140}
              height={140}
              className="object-contain"
            />

          </div>

          {/* Heading */}

          <h2 className="mt-8 text-4xl font-bold text-gray-900">
            Your Wishlist is Empty
          </h2>

          {/* Description */}

          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-gray-600">
            Save your favourite agricultural products so you can
            quickly find them later and add them to your cart.
          </p>

          {/* Button */}

          <Link
            href="/"
            className="
              mt-10
              inline-flex
              items-center
              gap-3
              rounded-xl
              bg-green-700
              px-8
              py-4
              text-lg
              font-semibold
              text-white
              transition
              hover:bg-green-800
            "
          >
            <ShoppingBag size={22} />

            Continue Shopping

            <ArrowRight size={18} />

          </Link>

        </div>

      </div>

    </section>
  );
};

export default EmptyWishlist;