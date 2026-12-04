"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";


import { Product } from "@/types/product";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCartStore } from "@/store";
interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
          100
      )
    : 0;

    const cartHydrated = useCartStore(
  (state) => state.hydrated
);

const wishlistHydrated = useWishlistStore(
  (state) => state.hydrated
);

    const addToWishlist = useWishlistStore(
  (state) => state.addToWishlist
);

const removeFromWishlist = useWishlistStore(
  (state) => state.removeFromWishlist
);

const wishlistItems = useWishlistStore(
  (state) => state.items
);

const isInWishlist =
  wishlistHydrated &&
  wishlistItems.some((item) => item.id === product.id);

const handleWishlist = (
  e: React.MouseEvent<HTMLButtonElement>
) => {
  e.preventDefault();
  e.stopPropagation();

  if (isInWishlist) {
    removeFromWishlist(product.id);
    return;
  }

  addToWishlist({
    id: product.id,
    slug: product.href.split("/").pop() ?? "",
    name: product.name,
    brand: product.brand,
    image: product.image,
    price: product.price,
    originalPrice: product.originalPrice,
    rating: product.rating,
    reviews: product.reviews,
    inStock: true,
    badge: product.badge,
    href: product.href,
  });
};


const addToCart = useCartStore(
  (state) => state.addToCart
);

const removeFromCart = useCartStore(
  (state) => state.removeFromCart
);

const cartItems = useCartStore(
  (state) => state.items
);

const isInCart =
  cartHydrated &&
  cartItems.some((item) => item.id === product.id);


const handleCart = (
  e: React.MouseEvent<HTMLButtonElement>
) => {
  e.preventDefault();
  e.stopPropagation();

  if (isInCart) {
    removeFromCart(product.id);
    return;
  }

  addToCart({
    id: product.id,
    name: product.name,
    image: product.image,
    href: product.href,
    brand: product.brand,
    price: product.price,
    originalPrice: product.originalPrice,
  });
};

  return (
    <div
      
      className="
        group

        flex
        h-full
        w-full
        min-h-[530px]

        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-gray-200
        bg-white
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-green-600
        hover:shadow-2xl
      "
    >
      <Link
href={product.href}
  className="flex h-full flex-col"

      >

     
      
      {/* ================= IMAGE ================= */}

      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-b from-white to-green-50">

        {/* Badge */}

        {product.badge && (
          <span className="absolute left-4 top-4 z-20 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white">
            {product.badge}
          </span>
        )}

        {/* Wishlist */}

        <button
         type="button"

    onClick={handleWishlist}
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
            transition-all
            duration-300
            hover:scale-110
            hover:bg-red-50
            hover:text-red-500
          "
        >
          <Heart fill={isInWishlist ? "currentColor" : "none"}
      className={isInWishlist ? "text-red-500" : "text-gray-700"} size={18} />
        </button>

        {/* Product Image */}

        <Image
          src={product.image}
          alt={product.name}
          width={220}
          height={220}
          className="
            max-h-56
            w-auto
            object-contain
            p-5
            transition-all
            duration-500
            group-hover:scale-110
            group-hover:rotate-1
          "
        />
      </div>

      {/* ================= CONTENT ================= */}

      <div className="flex flex-1 flex-col p-5">

        {/* Brand */}

        <span className="inline-flex w-fit items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          🌱 {product.brand}
        </span>

        {/* Product Name */}

        <h3 className="mt-4 min-h-[56px] line-clamp-2 text-xl font-bold leading-7 text-gray-900">
          {product.name}
        </h3>

        {/* Rating */}

        <div className="mt-4 flex items-center gap-3">

          <div className="flex items-center gap-1 rounded-md bg-green-600 px-2 py-1 text-white">

            <Star
              size={14}
              fill="currentColor"
            />

            <span className="text-xs font-semibold">
              {product.rating}
            </span>

          </div>

          <span className="text-sm text-gray-500">
            {product.reviews} Reviews
          </span>

        </div>

        {/* Price */}

        <div className="mt-5 flex flex-wrap items-center gap-2">

          <span className="text-[30px] font-bold text-green-700">
            ₹{product.price}
          </span>

          {product.originalPrice && (
            <>
              <span className="text-lg text-gray-400 line-through">
                ₹{product.originalPrice}
              </span>

              <span className="rounded bg-red-50 px-2 py-1 text-sm font-bold text-red-600">
                SAVE {discount}%
              </span>
            </>
          )}

        </div>
        

        {/* Add to Cart */}
    <button
  type="button"
  onClick={handleCart}
  className={`
    mt-auto
    flex
    w-full
    items-center
    justify-center
    gap-2
    rounded-xl
    px-4
    py-3
    font-semibold
    text-white
    transition-all
    duration-300
    ${
      isInCart
        ? "bg-green-800 hover:bg-green-600"
        : "bg-green-700 hover:bg-green-800"
    }
  `}
>
  <ShoppingCart size={18} />

  {isInCart ? "Added" : "Add To Cart"}
</button>
      </div>
 </Link>
    </div>
  );
};

export default ProductCard;