"use client";

import { useState } from "react";
import clsx from "clsx";

const tabs = [
  "All",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
  "Returned",
];

export default function OrdersTabs() {
  const [activeTab, setActiveTab] = useState("All");

  return (
    <div className="flex flex-wrap gap-3">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={clsx(
            "rounded-full border px-5 py-2 text-sm font-medium transition-all",
            activeTab === tab
              ? "border-green-600 bg-green-600 text-white"
              : "border-gray-300 bg-white text-gray-700 hover:border-green-500 hover:text-green-700"
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}