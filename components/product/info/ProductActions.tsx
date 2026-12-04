"use client";

import { Check, CreditCard, ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";

import { useCartStore } from "@/store";

interface ProductActionsProps {
  product: {
    id: number;
    name: string;
    image: string;
    href: string;
    brand: string;
    price: number;
  };
}

const ProductActions = ({ product }: ProductActionsProps) => {
  const router = useRouter();

  const addToCart = useCartStore((state) => state.addToCart);

  const isInCart = useCartStore((state) =>
    state.isInCart(product.id)
  );

  const handleCart = () => {
    if (isInCart) {
      router.push("/cart");
      return;
    }

    addToCart(product);
  };

  const handleBuyNow = () => {
    if (!isInCart) {
      addToCart(product);
    }

    router.push("/checkout");
  };

  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2">

      <button
        type="button"
        onClick={handleCart}
        className={`flex items-center justify-center gap-3 rounded-2xl py-3 font-semibold text-white transition
          ${
            isInCart
              ? "bg-green-800 hover:bg-green-900"
              : "bg-green-700 hover:bg-green-800"
          }`}
      >
        {isInCart ? (
          <>
            <Check size={18} />
            Go To Cart
          </>
        ) : (
          <>
            <ShoppingCart size={18} />
            Add To Cart
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleBuyNow}
        className="flex items-center justify-center gap-3 rounded-2xl border border-green-700 bg-white py-3 font-semibold text-green-700 transition hover:bg-green-50"
      >
        <CreditCard size={18} />
        Buy Now
      </button>

    </div>
  );
};

export default ProductActions;