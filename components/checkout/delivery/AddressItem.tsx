"use client";

import {
  Home,
  Building2,
  Ellipsis,
  CheckCircle2,
  Circle,
} from "lucide-react";

import type { Address } from "@/types/address";
import AddressActions from "./AddressActions";

interface Props {
  address: Address;
  selected: boolean;
  onSelect: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function AddressItem({
  address,
  selected,
  onSelect,
  onEdit,
  onDelete,
}: Props) {
  const Icon =
    address.type === "Home"
      ? Home
      : address.type === "Office"
      ? Building2
      : Ellipsis;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
        selected
          ? "border-green-600 bg-green-50/40"
          : "border-gray-200 bg-white hover:border-green-400 hover:shadow-sm"
      }`}
    >
      <div className="flex justify-between gap-4">
        {/* Left */}
        <div className="flex gap-4">
          {/* Icon */}
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
            <Icon size={30} />
          </div>

          {/* Details */}
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-semibold">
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

            {/* <AddressActions
              onEdit={onEdit}
              onDelete={onDelete}
            /> */}
          </div>
        </div>

        {/* Right */}
        <div className="mt-1">
          {selected ? (
            <CheckCircle2
              size={28}
              className="text-green-600"
            />
          ) : (
            <Circle
              size={28}
              className="text-gray-300"
            />
          )}
        </div>
      </div>
    </button>
  );
}