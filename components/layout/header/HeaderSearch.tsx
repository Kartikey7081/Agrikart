"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";

const HeaderSearch = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="relative w-full">

      <Search
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        className="
          h-11
          w-full
          rounded-xl
          border
          border-gray-300
          bg-white
          pl-12
          pr-12
          text-sm
          text-gray-800
          shadow-sm
          outline-none
          transition-all
          duration-300
          placeholder:text-gray-500
          focus:border-green-600
          focus:ring-4
          focus:ring-green-100
          focus:shadow-md
        "
      />

      {search && (
        <button
          onClick={() => setSearch("")}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-red-500"
        >
          <X size={18} />
        </button>
      )}

    </div>
  );
};

export default HeaderSearch;