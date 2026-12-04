"use client";

import { useState } from "react";

interface PackSizeProps {
  sizes: string[];
}

const PackSize = ({
  sizes,
}: PackSizeProps) => {
  const [selected, setSelected] = useState(sizes[0]);

  return (
    <div className="mt-4">

      <h3 className="mb-4 text-base font-semibold text-gray-900">
        Pack Size
      </h3>

      <div className="flex flex-wrap gap-4">

        {sizes.map((size) => (

          <button
            key={size}
            onClick={() => setSelected(size)}
            className={`rounded-xl border px-4 py-1 font-semibold transition ${
              selected === size
                ? "border-green-700 bg-green-700 text-white"
                : "border-gray-300 bg-white text-gray-700 hover:border-green-600"
            }`}
          >
            {size}
          </button>

        ))}

      </div>

    </div>
  );
};

export default PackSize;