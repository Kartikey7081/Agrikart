import Link from "next/link";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ProductCard from "../cards/ProductCard";

import { popularSeeds } from "@/data/products";

const PopularSeeds = () => {
  return (
    <section className="bg-[#f8faf7] py-20">
      <Container>
        {/* Heading */}

        <SectionHeading
          title="Popular Seeds"
          subtitle="High-quality seeds trusted by farmers across India."
        />

        {/* Products */}

<div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-stretch">          {popularSeeds.map((product) => (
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

export default PopularSeeds;