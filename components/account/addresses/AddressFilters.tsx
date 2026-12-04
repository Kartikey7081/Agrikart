"use client";

import { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Plus,
} from "lucide-react";

import Button from "@/components/ui/Button";

interface AddressFiltersProps {
  onAddAddress: () => void;
}

const addressTypes = [
  "All",
  "Home",
  "Office",
  "Other",
];

const sortOptions = [
  "Newest",
  "Default First",
  "Home First",
  "Office First",
];

export default function AddressFilters({
  onAddAddress,
}: AddressFiltersProps) {
  const [selectedType, setSelectedType] =
    useState("All");

  const [sortBy, setSortBy] =
    useState("Newest");

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      {/* Top Controls */}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}

        <div className="relative w-full lg:max-w-md">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by name, city or pincode..."
            className="
              h-12
              w-full
              rounded-xl
              border
              border-gray-300
              bg-white
              pl-11
              pr-4
              text-sm
              outline-none
              transition
              placeholder:text-gray-400
              focus:border-green-600
              focus:ring-2
              focus:ring-green-100
            "
          />
        </div>

        {/* Right Controls */}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Sort */}

          <div className="flex items-center gap-3">
            <SlidersHorizontal
              size={18}
              className="shrink-0 text-gray-500"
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
                bg-white
                px-4
                text-sm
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

          {/* Add Address */}

          <Button
            type="button"
            onClick={onAddAddress}
            className="h-12 shrink-0 rounded-xl"
          >
            <Plus size={18} />
            Add New Address
          </Button>
        </div>
      </div>

      {/* Divider */}

      <div className="my-5 border-t border-gray-100" />

      {/* Filter Chips */}

      <div className="flex flex-wrap gap-3">
        {addressTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() =>
              setSelectedType(type)
            }
            className={`
              rounded-full
              px-5
              py-2.5
              text-sm
              font-semibold
              transition-all
              ${
                selectedType === type
                  ? "bg-green-700 text-white"
                  : "border border-gray-300 bg-white text-gray-700 hover:border-green-700 hover:text-green-700"
              }
            `}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
}