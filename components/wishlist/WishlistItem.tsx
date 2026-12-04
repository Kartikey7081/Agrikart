"use client";

import Image from "next/image";
import Link from "next/link";

import {
  Heart,
  ShoppingCart,
  Check,
  Star,
} from "lucide-react";

import { WishlistItem as WishlistItemType } from "@/types/wishlist";

import {
  useWishlistStore,
} from "@/store/wishlist-store";

import {
  useCartStore,
} from "@/store";

interface WishlistItemProps {
  item: WishlistItemType;
}

const WishlistItem = ({
  item,
}: WishlistItemProps) => {

  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const isInCart = useCartStore(
    (state) => state.isInCart(item.id)
  );

  const discount = item.originalPrice
    ? Math.round(
        ((item.originalPrice - item.price) /
          item.originalPrice) *
          100
      )
    : 0;

    const removeFromCart = useCartStore(
  (state) => state.removeFromCart
);

  const handleAddToCart = () => {
      if (isInCart) {
    removeFromCart(item.id);
    return;
  }


    addToCart({
      id: item.id,
      name: item.name,
      image: item.image,
      href: item.href,
      brand: item.brand,
      price: item.price,
      originalPrice: item.originalPrice,
    });
  };

  return (
    <div
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-gray-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-xl
      "
    >

      {/* IMAGE */}

      <div className="relative overflow-hidden bg-gray-50">

        {/* Badge */}

        {item.badge && (

          <span
            className="
              absolute
              left-4
              top-4
              z-20
              rounded-full
              bg-green-600
              px-3
              py-1
              text-xs
              font-semibold
              text-white
            "
          >
            {item.badge}
          </span>

        )}

        {/* Remove */}

        <button
          onClick={() =>
            removeFromWishlist(item.id)
          }
          className="
            absolute
            right-4
            top-4
            z-20
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-white
            shadow-md
            transition
            hover:bg-red-50
          "
        >

          <Heart
            size={18}
            fill="currentColor"
            className="text-red-500"
          />

        </button>

        <Link href={item.href}>

          <Image
            src={item.image}
            alt={item.name}
            width={350}
            height={350}
            className="
              h-72
              w-full
              object-contain
              p-8
              transition
              duration-500
              group-hover:scale-105
            "
          />

        </Link>

      </div>

      {/* CONTENT */}

      <div className="space-y-4 p-5">

        {/* Brand */}

        <span
          className="
            rounded-full
            bg-green-100
            px-3
            py-1
            text-xs
            font-semibold
            text-green-700
          "
        >
          🌱 {item.brand}
        </span>

        {/* Name */}

        <Link href={item.href}>

          <h3
            className="
              line-clamp-2
              text-xl
              font-bold
              text-gray-900
              transition
              group-hover:text-green-700
            "
          >
            {item.name}
          </h3>

        </Link>

        {/* Rating */}

        <div className="flex items-center gap-2">

          <div
            className="
              flex
              items-center
              gap-1
              rounded-md
              bg-green-600
              px-2
              py-1
              text-white
            "
          >

            <Star
              size={13}
              fill="currentColor"
            />

            <span className="text-xs">
              {item.rating}
            </span>

          </div>

          <span
            className="
              text-sm
              text-gray-500
            "
          >
            {item.reviews} Reviews
          </span>

        </div>

        {/* Price */}

        <div className="flex items-center gap-2">

          <span
            className="
              text-3xl
              font-bold
              text-green-700
            "
          >
            ₹{item.price}
          </span>

          {item.originalPrice && (

            <>
              <span
                className="
                  text-gray-400
                  line-through
                "
              >
                ₹{item.originalPrice}
              </span>

              <span
                className="
                  rounded
                  bg-red-50
                  px-2
                  py-1
                  text-xs
                  font-bold
                  text-red-600
                "
              >
                {discount}% OFF
              </span>

            </>

          )}

        </div>

        {/* Button */}

        {item.inStock ? (

          <button
            onClick={handleAddToCart}
            className={`
              flex
              h-12
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              font-semibold
              text-white
              transition
              ${
                isInCart
                  ? "bg-green-800"
                  : "bg-green-700 hover:bg-green-800"
              }
            `}
          >

         {isInCart ? (
  <>
    <Check size={18} />
    Added
  </>
) : (
  <>
    <ShoppingCart size={18} />
    Add To Cart
  </>
)}

          </button>

        ) : (

          <button
            disabled
            className="
              h-12
              w-full
              rounded-xl
              bg-gray-200
              font-semibold
              text-gray-500
            "
          >
            Out Of Stock
          </button>

        )}

      </div>

    </div>
  );
};

export default WishlistItem;