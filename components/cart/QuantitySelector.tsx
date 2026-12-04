"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

const QuantitySelector = ({
  quantity,
  onIncrease,
  onDecrease,
}: QuantitySelectorProps) => {
  return (
    <div className="flex h-11 w-fit items-center overflow-hidden rounded-xl border border-gray-300">

      <button
        onClick={onDecrease}
        className="flex h-full w-11 items-center justify-center transition hover:bg-gray-100"
      >
        <Minus size={16} />
      </button>

      <div className="flex h-full min-w-[50px] items-center justify-center border-x border-gray-300 font-semibold">
        {quantity}
      </div>

      <button
        onClick={onIncrease}
        className="flex h-full w-11 items-center justify-center transition hover:bg-gray-100"
      >
        <Plus size={16} />
      </button>

    </div>
  );
};

export default QuantitySelector;