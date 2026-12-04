import Link from "next/link";

import Container from "../common/Container";
import ProductCard from "../cards/ProductCard";

import { featuredFertilizers } from "@/data/products";

const FeaturedFertilizers = () => {
  return (
    <section className="bg-white py-20">
      <Container>

        {/* Header */}

        <div className="mb-12 flex items-center justify-between">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-green-700">
              Featured Collection
            </p>

            <h2 className="mt-2 text-4xl font-bold text-gray-900">
              Featured Fertilizers
            </h2>

            <p className="mt-2 text-gray-500">
              Improve soil health with premium fertilizers.
            </p>

          </div>


        </div>

        {/* Products */}

  <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-stretch">
          {featuredFertilizers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>
 {/* View All */}

        <div className="mt-10 flex justify-center">
          <Link
            href="/seeds"
            className="rounded-xl border border-green-700 px-8 py-3 font-semibold text-green-700 transition-all duration-300 hover:bg-green-700 hover:text-white"
          >
            View All Products →
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedFertilizers;