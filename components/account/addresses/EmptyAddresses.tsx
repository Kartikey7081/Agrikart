"use client";

import Link from "next/link";

import {
  MapPin,
  ShoppingBag,
  Plus,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

interface EmptyAddressesProps {
  onAddAddress?: () => void;
}

export default function EmptyAddresses({
  onAddAddress,
}: EmptyAddressesProps) {
  return (
    <Card className="p-12">
      <div className="mx-auto max-w-xl text-center">
        {/* Icon */}

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
          <MapPin
            size={46}
            className="text-green-700"
          />
        </div>

        {/* Title */}

        <h2 className="mt-8 text-3xl font-bold text-gray-900">
          No Saved Addresses
        </h2>

        {/* Description */}

        <p className="mt-4 leading-7 text-gray-500">
          You have not added any delivery addresses yet.
          Add your first address to make checkout faster
          and easier.
        </p>

        {/* Actions */}

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button
            onClick={onAddAddress}
          >
            <Plus size={18} />

            Add Address
          </Button>

          <Link href="/products">
            <Button variant="outline">
              <ShoppingBag size={18} />

              Start Shopping
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}