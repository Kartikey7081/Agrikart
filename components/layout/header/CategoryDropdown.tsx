"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { Category } from "@/types/navbarCategory";

interface Props {
  category: Category;
}

const CategoryDropdown = ({ category }: Props) => {
  return (
    <div className="group relative">

      <Link
        href={category.href}
        className="flex items-center gap-1 rounded-lg px-4 py-3 text-[15px] font-semibold text-gray-800 transition-all duration-300 hover:bg-green-50 hover:text-green-700"
      >
        {category.name}

        {category.children && (
          <ChevronDown
            size={16}
            className="transition-transform duration-300 group-hover:rotate-180"
          />
        )}
      </Link>

      {category.children && (
        <div className="invisible absolute left-0 top-full z-50 mt-2 w-60 rounded-2xl border border-gray-200 bg-white p-2 opacity-0 shadow-xl transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

          {category.children.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-green-50 hover:text-green-700"
            >
              {item.name}
            </Link>
          ))}

        </div>
      )}

    </div>
  );
};

export default CategoryDropdown;