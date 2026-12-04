import { ChevronRight, Percent } from "lucide-react";

export default function PromoCard() {
  return (
    <button
      className="
        flex
        w-full
        items-center
        justify-between
        rounded-2xl
        border
        border-gray-200
        p-5
        transition-all
        duration-300
        hover:border-green-500
        hover:shadow-md
      "
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
          <Percent
            size={22}
            className="text-green-700"
          />
        </div>

        <div className="text-left">
          <h3 className="font-semibold text-gray-900">
            Promos
          </h3>

          <p className="text-sm text-gray-500">
            Apply promo to save on orders
          </p>
        </div>
      </div>

      <ChevronRight
        size={20}
        className="text-gray-400"
      />
    </button>
  );
}