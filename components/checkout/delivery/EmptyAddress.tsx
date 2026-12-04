"use client";

import { MapPinPlus } from "lucide-react";

// interface EmptyAddressProps {
//   onAdd: () => void;
// }

 export default function EmptyAddress(
//{
//   onAdd,
// }: EmptyAddressProps
) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-8 py-20 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
        <MapPinPlus
          size={36}
          className="text-green-700"
        />
      </div>

      <h3 className="text-xl font-bold">
        No Saved Address
      </h3>

      <p className="mt-3 text-gray-500">
        Add a delivery address to continue
        shopping.
      </p>

      <button
        type="button"
        
        className="
          mt-8
          rounded-xl
          bg-green-700
          px-8
          py-3
          font-semibold
          text-white
          transition
          hover:bg-green-800
        "
      >
        Add Address
      </button>
    </div>
  );
}