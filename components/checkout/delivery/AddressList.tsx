"use client";

import type { Address } from "@/types/address";
import AddressItem from "./AddressItem";
import { useMemo } from "react";


interface Props {
  addresses: Address[];
  selectedAddress: Address | null;
  onSelectAddress: (address: Address) => void;

  search: string;

  onEdit?: (address: Address) => void;
  onDelete?: (address: Address) => void;
}

export default function AddressList({
  addresses,
  selectedAddress,
  onSelectAddress,
  onEdit,
  onDelete,
  search,
}: Props) {
    const filteredAddresses = useMemo(() => {
  const keyword = search.toLowerCase();

  return addresses.filter((address) =>
    [
      address.type,
      address.fullName,
      address.addressLine1,
      address.addressLine2,
      address.city,
      address.state,
      address.phone,
      address.pincode,
    ]
      .join(" ")
      .toLowerCase()
      .includes(keyword)
  );
}, [addresses, search]);
  if (filteredAddresses.length === 0) {
    return (
      <div className="flex h-60 items-center justify-center rounded-2xl border border-dashed border-gray-300">
        <div className="text-center">
          <h3 className="text-lg font-semibold">
            No saved addresses
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Add your first delivery address.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {filteredAddresses.map((address) => (
        <AddressItem
          key={address.id}
          address={address}
          selected={selectedAddress?.id === address.id}
          onSelect={() => onSelectAddress(address)}
          onEdit={() => onEdit?.(address)}
          onDelete={() => onDelete?.(address)}
        />
      ))}
    </div>
  );
}