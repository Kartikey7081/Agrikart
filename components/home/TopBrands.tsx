import Container from "../common/Container";
import BrandCard from "../cards/BrandCard";

import { brands } from "@/data/brands";

const TopBrands = () => {
  return (
    <section className="bg-[#f8faf7] py-20">
      <Container>

        <div className="mb-12 text-center">

          <p className="text-sm font-semibold uppercase tracking-[4px] text-green-700">
            Trusted Brands
          </p>

          <h2 className="mt-2 text-4xl font-bold text-gray-900">
            Shop by Top Brands
          </h2>

          <p className="mt-3 text-gray-500">
            Indias most trusted agriculture brands.
          </p>

        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">

          {brands.map((brand) => (
            <BrandCard
              key={brand.id}
              brand={brand}
            />
          ))}

        </div>

      </Container>
    </section>
  );
};

export default TopBrands;