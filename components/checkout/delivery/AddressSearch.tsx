"use client";

import { Search, X } from "lucide-react";

interface AddressSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function AddressSearch({
  value,
  onChange,
}: AddressSearchProps) {
  return (
    <div className="relative">
      {/* Search Icon */}
      <Search
        size={20}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      {/* Input */}
      <input
        type="text"
        value={value}
        placeholder="Search saved address..."
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-12 pr-12 text-sm outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100"
      />

      {/* Clear Button */}
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}