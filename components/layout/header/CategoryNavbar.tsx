"use client";

import Container from "@/components/common/Container";

import { categories } from "@/data/navbarCategories";

import CategoryDropdown from "./CategoryDropdown";

const CategoryNavbar = () => {
  return (
    <nav className="hidden border-b border-gray-200 bg-white lg:block">

      <Container>

        <div className="flex items-center justify-center gap-2">

          {categories.map((category) => (
            <CategoryDropdown
              key={category.id}
              category={category}
            />
          ))}

        </div>

      </Container>

    </nav>
  );
};

export default CategoryNavbar;