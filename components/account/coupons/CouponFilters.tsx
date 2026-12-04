"use client";

import { useState } from "react";

import {
  Search,
  Plus,
  SlidersHorizontal,
} from "lucide-react";

import Button from "@/components/ui/Button";

const statuses = [
  "All",
  "Available",
  "Used",
  "Expired",
];

const sortOptions = [
  "Latest",
  "Expiry Date",
  "Highest Discount",
];

export default function CouponFilters() {
  const [status, setStatus] =
    useState("All");

  const [sortBy, setSortBy] =
    useState("Latest");

  const [couponCode, setCouponCode] =
    useState("");

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Top Row */}

      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Search */}

        <div className="relative w-full xl:max-w-md">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search coupons..."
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

        {/* Right Side */}

        <div className="flex flex-col gap-3 lg:flex-row">
          {/* Sort */}

          <div className="flex items-center gap-2">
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

          {/* Coupon Input */}

          <div className="flex gap-3">
            <input
              value={couponCode}
              onChange={(e) =>
                setCouponCode(
                  e.target.value
                )
              }
              placeholder="Enter coupon code"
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
            />

            <Button>
              <Plus size={18} />
              Apply
            </Button>
          </div>
        </div>
      </div>

      {/* Status */}

      <div className="mt-6 flex flex-wrap gap-3">
        {statuses.map((item) => (
          <button
            key={item}
            onClick={() =>
              setStatus(item)
            }
            className={`
              rounded-full
              px-5
              py-2.5
              text-sm
              font-semibold
              transition-all
              ${
                status === item
                  ? "bg-green-700 text-white"
                  : "border border-gray-300 bg-white text-gray-700 hover:border-green-700 hover:text-green-700"
              }
            `}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}