"use client";

import { MapPin, Phone, User } from "lucide-react";

import Card from "@/components/ui/Card";

export default function DeliveryAddress() {
  return (
    <Card className="h-full p-6">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-green-100 p-3 text-green-700">
          <MapPin size={20} />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Delivery Address
          </h2>

          <p className="text-sm text-gray-500">
            Shipping destination
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-5">
        <div className="flex gap-3">
          <User
            size={18}
            className="mt-1 text-gray-400"
          />

          <div>
            <p className="font-semibold">
              Kartikeya Mishra
            </p>

            <p className="text-sm text-gray-500">
              Recipient
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-gray-50 p-4">
          <p className="leading-7 text-gray-700">
            221B Baker Street
            <br />
            Near Green Park
            <br />
            Kanpur,
            Uttar Pradesh - 208001
          </p>
        </div>

        <div className="flex gap-3">
          <Phone
            size={18}
            className="mt-1 text-gray-400"
          />

          <div>
            <p className="font-medium">
              +91 9876543210
            </p>

            <p className="text-sm text-gray-500">
              Contact Number
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}