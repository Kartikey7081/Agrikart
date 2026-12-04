import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbProps {
  category: string;
  subCategory: string;
  productName: string;
}

const Breadcrumb = ({
  category,
  subCategory,
  productName,
}: BreadcrumbProps) => {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-8 flex flex-wrap items-center gap-2  px-3 py-2 "
    >
      {/* Home */}

      <Link
        href="/"
        className="flex items-center gap-2 text-gray-500 transition hover:text-green-700"
      >
        <Home size={18} />

        <span className="font-medium">Home</span>
      </Link>

      <ChevronRight
        size={18}
        className="text-gray-400"
      />

      {/* Category */}

      <Link
        href="/products"
        className="font-medium text-gray-500 transition hover:text-green-700"
      >
        {category}
      </Link>

      <ChevronRight
        size={18}
        className="text-gray-400"
      />

      {/* Sub Category */}

      <span className="font-medium text-gray-500">
        {subCategory}
      </span>

      <ChevronRight
        size={18}
        className="text-gray-400"
      />

      {/* Product */}

      <span className="font-semibold text-green-700">
        {productName}
      </span>
    </nav>
  );
};

export default Breadcrumb;