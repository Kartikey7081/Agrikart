"use client";

import {
  Home,
  Building2,
  MapPin,
  Star,
} from "lucide-react";

import Card from "@/components/ui/Card";

import { addresses } from "@/data/addressData";

export default function AddressStats() {
  const totalAddresses = addresses.length;

  const defaultAddress = addresses.filter(
    (address) => address.isDefault
  ).length;

  const homeAddresses = addresses.filter(
    (address) => address.type === "Home"
  ).length;

  const officeAddresses = addresses.filter(
    (address) => address.type === "Office"
  ).length;

  return (
    <Card className="p-8">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {/* Total */}

        <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700">
                Total Addresses
              </p>

              <h2 className="mt-3 text-4xl font-bold text-gray-900">
                {totalAddresses}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Saved addresses
              </p>
            </div>

            <div className="rounded-2xl bg-green-100 p-4">
              <MapPin
                size={30}
                className="text-green-700"
              />
            </div>
          </div>
        </div>

        {/* Default */}

        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700">
                Default Address
              </p>

              <h2 className="mt-3 text-4xl font-bold text-gray-900">
                {defaultAddress}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Default delivery
              </p>
            </div>

            <div className="rounded-2xl bg-blue-100 p-4">
              <Star
                size={30}
                className="text-blue-700"
              />
            </div>
          </div>
        </div>

        {/* Home */}

        <div className="rounded-2xl border border-purple-200 bg-purple-50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-700">
                Home
              </p>

              <h2 className="mt-3 text-4xl font-bold text-gray-900">
                {homeAddresses}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Home locations
              </p>
            </div>

            <div className="rounded-2xl bg-purple-100 p-4">
              <Home
                size={30}
                className="text-purple-700"
              />
            </div>
          </div>
        </div>

        {/* Office */}

        <div className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-700">
                Office
              </p>

              <h2 className="mt-3 text-4xl font-bold text-gray-900">
                {officeAddresses}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Work locations
              </p>
            </div>

            <div className="rounded-2xl bg-orange-100 p-4">
              <Building2
                size={30}
                className="text-orange-700"
              />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}