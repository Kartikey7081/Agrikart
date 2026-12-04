"use client";

import Card from "@/components/ui/Card";
import { MapPin } from "lucide-react";

import { DeliveryAddress as DeliveryAddressType } from "@/types/order";

interface DeliveryAddressProps {
  address: DeliveryAddressType;
}

export default function DeliveryAddress({
  address,
}: DeliveryAddressProps) {
  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100">
          <MapPin
            size={18}
            className="text-green-700"
          />
        </div>

        <h2 className="text-lg font-bold">
          Delivery Address
        </h2>
      </div>

      <div className="space-y-1 text-gray-700">
        <p className="text-base font-semibold text-gray-900">
          {address.fullName}
        </p>

        <p>{address.phone}</p>

        <p>{address.address}</p>

        <p>
          {address.city}, {address.state}
        </p>

        <p>{address.pincode}</p>
      </div>
    </Card>
  );
}