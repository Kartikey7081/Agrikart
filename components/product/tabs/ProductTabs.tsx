"use client";

import { useState } from "react";

import Description from "./Description";
import HowToUse from "./HowToUse";
import Reviews from "./Reviews";

interface ProductTabsProps {
  description: string;
  howToUse: string[];
  reviews: {
    name: string;
    rating: number;
    comment: string;
  }[];
}

const tabs = [
  "Description",
  "How To Use",
  "Reviews",
];

const ProductTabs = ({
  description,
  howToUse,
  reviews,
}: ProductTabsProps) => {
  const [activeTab, setActiveTab] =
    useState("Description");

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 lg:p-8 shadow-sm">

      <div className="flex gap-4 border-b pb-5">

        {tabs.map((tab) => (

          <button
            key={tab}
            onClick={() =>
              setActiveTab(tab)
            }
            className={`rounded-xl px-5 py-3 font-semibold transition ${
              activeTab === tab
                ? "bg-green-700 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-green-100"
            }`}
          >
            {tab}
          </button>

        ))}

      </div>

      <div className="mt-8">

        {activeTab === "Description" && (
          <Description
            description={description}
          />
        )}

        {activeTab === "How To Use" && (
          <HowToUse
            steps={howToUse}
          />
        )}

        {activeTab === "Reviews" && (
          <Reviews
            reviews={reviews}
          />
        )}

      </div>

    </div>
  );
};

export default ProductTabs;