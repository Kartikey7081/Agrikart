import Image from "next/image";
import Link from "next/link";

import { Category } from "@/types/category";

interface CategoryCardProps {
  category: Category;
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  return (
    <Link
      href={category.href}
      className="group block overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-green-600 hover:shadow-xl"
    >
      <div className="relative h-40 w-full bg-gray-50">
        <Image
          src={category.image}
          alt={category.title}
        fill
className="object-contain p-3 group-hover:scale-110 transition duration-500"        />
      </div>
      <div className="border-t bg-white px-4 py-4 text-center">

      <h3 className="mt-3 text-center text-sm font-semibold text-gray-800">
        {category.title}
      </h3>
      </div>
    </Link>
  );
};

export default CategoryCard;