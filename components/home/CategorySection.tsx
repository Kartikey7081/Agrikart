import Container from "../common/Container";

import CategoryCard from "../cards/CategoryCard";

import { categories } from "@/data/categories";

const CategorySection = () => {
  return (
    <section className="bg-white py-12">
      <Container>
              <div className="text-center">

                <p className="text-sm font-semibold uppercase tracking-[4px] text-green-700">
            Categories
          </p>
<h2 className="mt-3 text-4xl font-bold text-gray-900">
            Shop by Category
          </h2>

          <p className="mt-3 text-lg text-gray-500">
            Everything you need for modern farming
          </p>

        </div>


        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6 xl:grid-cols-8">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>

      </Container>
    </section>
  );
};

export default CategorySection;