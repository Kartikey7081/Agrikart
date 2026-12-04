import Link from "next/link";
import { ChevronRight } from "lucide-react";

const Breadcrumb = () => {
  return (
    <section className="border-b border-gray-200 bg-white">

      <div className="mx-auto flex max-w-7xl items-center gap-2 px-6 py-4 text-sm">

        <Link
          href="/"
          className="text-gray-500 transition hover:text-green-700"
        >
          Home
        </Link>

        <ChevronRight
          size={16}
          className="text-gray-400"
        />

        <span className="font-semibold text-green-700">
          Cart
        </span>

      </div>

    </section>
  );
};

export default Breadcrumb;