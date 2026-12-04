import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

const CTA = () => {
  return (
    <section className="bg-white pb-12">

      <div className="mx-auto max-w-7xl px-6">

        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-green-100 bg-gradient-to-r from-green-50 via-white to-green-50 px-8 py-6 lg:flex-row">

          {/* Left */}

          <div className="flex items-center gap-5">

            {/* Icon */}

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-green-600">

              <Leaf
                size={28}
                className="text-white"
              />

            </div>

            {/* Text */}

            <div>

              <h2 className="text-2xl font-bold text-gray-900">
                Join AgriKart and Take Your Farming to the Next Level
              </h2>

              <p className="mt-2 max-w-3xl text-base leading-7 text-gray-600">
                Get access to premium agricultural products and expert advice.
                Together, lets grow a better future.
              </p>

            </div>

          </div>

          {/* Buttons */}

          <div className="flex shrink-0 gap-3">

            <Link
              href="/products"
              className="flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 text-base font-semibold text-white transition hover:bg-green-800"
            >
              Shop Now

              <ArrowRight size={18} />

            </Link>

            <Link
              href="/contact"
              className="rounded-xl border-2 border-green-700 px-6 py-3 text-base font-semibold text-green-700 transition hover:bg-green-700 hover:text-white"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
};

export default CTA;