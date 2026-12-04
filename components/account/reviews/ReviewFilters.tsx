"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

const ratings = [
  "All",
  "5★",
  "4★",
  "3★",
  "2★",
  "1★",
];

const sortOptions = [
  "Newest",
  "Oldest",
  "Highest Rating",
  "Lowest Rating",
];

export default function ReviewFilters() {
  const [selectedRating, setSelectedRating] =
    useState("All");

  const [sortBy, setSortBy] =
    useState("Newest");

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Top Row */}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}

        <div className="relative w-full lg:max-w-md">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search your reviews..."
            className="
              h-12
              w-full
              rounded-xl
              border
              border-gray-300
              pl-11
              pr-4
              outline-none
              transition
              focus:border-green-600
              focus:ring-2
              focus:ring-green-100
            "
          />
        </div>

        {/* Sort */}

        <div className="flex items-center gap-3">
          <SlidersHorizontal
            size={18}
            className="text-gray-500"
          />

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
            className="
              h-12
              rounded-xl
              border
              border-gray-300
              px-4
              outline-none
              transition
              focus:border-green-600
              focus:ring-2
              focus:ring-green-100
            "
          >
            {sortOptions.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Rating Filters */}

      <div className="mt-6 flex flex-wrap gap-3">
        {ratings.map((rating) => (
          <button
            key={rating}
            onClick={() =>
              setSelectedRating(rating)
            }
            className={`
              rounded-full
              px-5
              py-2.5
              text-sm
              font-semibold
              transition-all
              ${
                selectedRating === rating
                  ? "bg-green-700 text-white"
                  : "border border-gray-300 bg-white text-gray-700 hover:border-green-600 hover:text-green-700"
              }
            `}
          >
            {rating}
          </button>
        ))}
      </div>
    </div>
  );
}