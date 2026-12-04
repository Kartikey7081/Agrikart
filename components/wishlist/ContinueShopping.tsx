import Link from "next/link";
import {
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

const ContinueShopping = () => {
  return (
    <section className="py-16">

      <div className="mx-auto max-w-7xl px-4">

        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-8
            rounded-3xl
            border
            border-green-100
            bg-gradient-to-r
            from-green-50
            to-white
            px-8
            py-8
            shadow-sm
            lg:flex-row
          "
        >

          {/* Left */}

          <div className="flex items-center gap-5">

            <div
              className="
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-green-700
                text-white
              "
            >

              <ShoppingBag size={34} />

            </div>

            <div>

              <h2
                className="
                  text-3xl
                  font-bold
                  text-gray-900
                "
              >
                Discover More Products
              </h2>

              <p
                className="
                  mt-2
                  max-w-xl
                  text-gray-600
                "
              >
                Browse thousands of premium
                seeds, fertilizers and
                pesticides carefully selected
                for every farmer.
              </p>

            </div>

          </div>

          {/* Right */}

          <Link
            href="/products"
            className="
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

            Continue Shopping

            <ArrowRight size={20} />

          </Link>

        </div>

      </div>

    </section>
  );
};

export default ContinueShopping;