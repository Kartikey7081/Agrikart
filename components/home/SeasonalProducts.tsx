import Image from "next/image";
import Link from "next/link";

import Container from "../common/Container";
import SeasonalBannerCard from "../cards/SeasonalBannerCard";

import {
  seasonalBanner,
  seasonalProducts,
} from "@/data/seasonal";

const SeasonalProducts = () => {
  return (
    <section className="bg-white py-16">
      <Container>
        {/* Header */}

        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[4px] text-green-700">
              Seasonal Collection
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              Seasonal Products
            </h2>

            <p className="mt-3 text-gray-500">
              Best products recommended for this farming season.
            </p>
          </div>

          <Link
            href="/seasonal"
            className="w-fit rounded-xl border border-green-700 px-5 py-3 font-medium text-green-700 transition hover:bg-green-700 hover:text-white"
          >
            View All →
          </Link>
        </div>

        {/* Content */}

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">

          {/* Left Banner */}

          <div className="overflow-hidden rounded-3xl shadow-md">
            <SeasonalBannerCard banner={seasonalBanner} />
          </div>

          {/* Products */}

          <div className="grid grid-cols-2 gap-4">

            {seasonalProducts.map((product) => (
              <Link
                key={product.id}
                href={product.href}
                className="group rounded-2xl border border-gray-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-green-600 hover:shadow-lg"
              >
              <div className="flex h-52 items-center justify-center rounded-xl bg-gray-50 p-4">
  <Image
    src={product.image}
    alt={product.name}
    width={180}
    height={180}
    className="max-h-40 max-w-40 object-contain transition duration-300 group-hover:scale-110"
  />
</div>

                <h3 className="mt-4 line-clamp-2 text-base font-semibold text-gray-900">
                  {product.name}
                </h3>

                <p className="mt-2 text-2xl font-bold text-green-700">
                  ₹{product.price}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SeasonalProducts;