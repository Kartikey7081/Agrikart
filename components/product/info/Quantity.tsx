"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const Quantity = () => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mt-4">

      <h3 className="mb-2 text-lg font-semibold text-gray-900">
        Quantity
      </h3>

      <div className="flex items-center gap-4">

        <button
          type="button"
          onClick={() =>
            quantity > 1 &&
            setQuantity(quantity - 1)
          }
          className="flex h-8 w-9 items-center text-black justify-center rounded-xl border border-gray-300 bg-white transition hover:border-green-700 hover:bg-green-50"
        >
          <Minus size={15} /> 
        </button>

        <div className="flex h-10 w-12 items-center justify-center rounded-xl border border-gray-300 bg-white text-xl font-bold text-gray-900">
          {quantity}
        </div>

        <button
          type="button"
          onClick={() =>
            setQuantity(quantity + 1)
          }
          className="flex h-8 w-9 text-black items-center justify-center rounded-xl border border-gray-300 bg-white transition hover:border-green-700 hover:bg-green-50"
        >
          <Plus size={15} />
        </button>

      </div>

    </div>
  );
};

export default Quantity;