"use client";

import {
  Home,
  Building2,
  MapPin,
  Pencil,
  Trash2,
  Star,
} from "lucide-react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

import { Address } from "@/types/address";

interface AddressCardProps {
  address: Address;
  onEdit: () => void;
  onDelete?: () => void;
  onSetDefault?: () => void;
}

export default function AddressCard({
  address,
  onEdit,
  onDelete,
  onSetDefault,
}: AddressCardProps) {
  const getTypeIcon = () => {
    switch (address.type) {
      case "Home":
        return (
          <Home
            size={18}
            className="text-green-700"
          />
        );

      case "Office":
        return (
          <Building2
            size={18}
            className="text-blue-700"
          />
        );

      default:
        return (
          <MapPin
            size={18}
            className="text-orange-700"
          />
        );
    }
  };

  const getBadgeStyle = () => {
    switch (address.type) {
      case "Home":
        return "bg-green-100 text-green-700";

      case "Office":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-orange-100 text-orange-700";
    }
  };

  return (
    <Card className="overflow-hidden border border-gray-200 p-6 transition-all duration-300 hover:shadow-lg">
      {/* Header */}

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${getBadgeStyle()}`}
          >
            {getTypeIcon()}

            {address.type}
          </div>

          {address.isDefault && (
            <div className="flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-700">
              <Star
                size={16}
                fill="currentColor"
              />

              Default
            </div>
          )}
        </div>
      </div>

      {/* Address */}

      <div className="mt-6">
        <h3 className="text-xl font-semibold text-gray-900">
          {address.fullName}
        </h3>

        <p className="mt-2 font-medium text-gray-600">
          {address.phone}
        </p>

        <div className="mt-4 flex gap-3">
          <MapPin
            size={18}
            className="mt-1 shrink-0 text-gray-500"
          />

          <div className="leading-7 text-gray-600">
            <p>{address.addressLine1}</p>

            {address.addressLine2 && (
              <p>{address.addressLine2}</p>
            )}

            {address.landmark && (
              <p>{address.landmark}</p>
            )}

            <p>
              {address.city}, {address.state}
            </p>

            <p>{address.pincode}</p>
          </div>
        </div>
      </div>

      {/* Actions */}

      <div className="mt-8 flex flex-wrap gap-3">
        <Button
          variant="outline"
          onClick={onEdit}
        >
          <Pencil size={18} />

          Edit
        </Button>

        <Button
          variant="outline"
          onClick={onDelete}
          className="border-red-200 text-red-600 hover:bg-red-50"
        >
          <Trash2 size={18} />

          Delete
        </Button>

        {!address.isDefault && (
          <Button
            onClick={onSetDefault}
          >
            <Star size={18} />

            Set Default
          </Button>
        )}
      </div>
    </Card>
  );
}