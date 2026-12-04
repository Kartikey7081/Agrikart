"use client";

import { MapPin } from "lucide-react";

const DeliveryLocation = () => {
  return (
    <button
      className="
        hidden
        lg:flex
        items-center
        gap-3
        rounded-xl
        px-3
        py-2
        transition
        hover:bg-gray-100
      "
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50">
        <MapPin
          size={22}
          className="text-green-700"
        />
      </div>

      <div className="text-left">

        <p className="text-xs text-gray-500">
          Deliver to
        </p>

        <p className="font-semibold text-gray-900">
          Kanpur, Uttar Pradesh
        </p>

      </div>

    </button>
  );
};

export default DeliveryLocation;