"use client";

import { MapPin, Pencil } from "lucide-react";
import type { Address } from "@/types/address";
interface Props {
  address: Address;
  onEdit: () => void;
}

export default function AddressCard({
  address,
  onEdit,
}: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4">
          {/* Icon */}
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700">
            <MapPin size={24} />
          </div>

          {/* Address */}
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold">
                {address.type}
              </h3>

              {address.isDefault && (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  Default
                </span>
              )}
            </div>

            <p className="mt-2 font-semibold">
              {address.fullName}
            </p>

            <p className="mt-1 text-gray-600">
              {address.addressLine1}
              {address.addressLine2 &&
                `, ${address.addressLine2}`}
            </p>

            <p className="text-gray-600">
              {address.city}, {address.state} -{" "}
              {address.pincode}
            </p>

            <p className="mt-1 text-gray-700">
              {address.phone}
            </p>
          </div>
        </div>

        {/* Edit */}
        <button
          onClick={onEdit}
          className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium transition hover:border-green-500 hover:text-green-600"
        >
          <Pencil size={16} />
          Edit
        </button>
      </div>
    </div>
  );
}