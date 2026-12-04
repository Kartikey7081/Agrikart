"use client";

import {
  AlertTriangle,
  MapPin,
  X,
} from "lucide-react";

import Button from "@/components/ui/Button";

import { Address } from "@/types/address";

interface DeleteAddressModalProps {
  open: boolean;
  address: Address | null;
  onClose: () => void;
  onDelete: () => void;
}

export default function DeleteAddressModal({
  open,
  address,
  onClose,
  onDelete,
}: DeleteAddressModalProps) {
  if (!open || !address) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">
      <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl">
        {/* Header */}

        <div className="flex items-center justify-between border-b p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-red-100 p-3">
              <AlertTriangle
                size={26}
                className="text-red-600"
              />
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Delete Address
              </h2>

              <p className="text-sm text-gray-500">
                This action cannot be undone.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* Address Preview */}

        <div className="p-6">
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <div className="flex items-start gap-3">
              <MapPin
                size={20}
                className="mt-1 text-green-700"
              />

              <div>
                <h3 className="font-semibold text-gray-900">
                  {address.fullName}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {address.phone}
                </p>

                <p className="mt-3 leading-6 text-gray-600">
                  {address.addressLine1}
                  {address.addressLine2 &&
                    `, ${address.addressLine2}`}
                  <br />
                  {address.city}, {address.state}
                  <br />
                  {address.pincode}
                </p>
              </div>
            </div>
          </div>

          {address.isDefault && (
            <div className="mt-5 rounded-2xl border border-yellow-200 bg-yellow-50 p-4">
              <p className="text-sm font-medium text-yellow-700">
                This is your default delivery address.
                Please select another default address
                before deleting this one.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}

        <div className="flex flex-col gap-3 border-t p-6 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            onClick={onDelete}
            disabled={address.isDefault}
            className="bg-red-600 hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300"
          >
            Delete Address
          </Button>
        </div>
      </div>
    </div>
  );
}