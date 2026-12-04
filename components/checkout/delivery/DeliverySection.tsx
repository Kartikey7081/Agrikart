"use client";

import { useState } from "react";

import Card from "@/components/ui/Card";

import DeliveryHeader from "./DeliveryHeader";
import AddressCard from "./AddressCard";
import EmptyAddress from "./EmptyAddress";
import WarningCard from "./WarningCard";
import InstructionCard from "./InstructionCard";
import EditAddressModal from "./EditAddressModal";
import { addresses } from "@/data/addressData";
import type { Address } from "@/types/address";
export default function DeliverySection() {
  // Replace with your auth state later
  const isLoggedIn = true;

  const [openSidebar, setOpenSidebar] = useState(false);

 const [selectedAddress, setSelectedAddress] =
  useState<Address | null>(null);

  const hasAddress = selectedAddress !== null;

  const handleOpenSidebar = () => {
    if (!isLoggedIn) {
      alert("Please login first");
      return;
    }

    setOpenSidebar(true);
  };

  return (
    <>
      <Card className="p-6">
        <DeliveryHeader

          hasAddress={hasAddress}
          onAction={handleOpenSidebar}
        />

        <div className="mt-6 space-y-4">
    {selectedAddress ? (
  <AddressCard
    address={selectedAddress}
    onEdit={handleOpenSidebar}
  />
) : (
  <EmptyAddress />
)}

          <WarningCard />

          <div className="pt-2">
            <h3 className="mb-4 text-lg font-semibold">
              Additional Instructions
            </h3>

            <InstructionCard
              title="Address Instruction"
              description="Apartment, Floor, Landmark"
            />

            <InstructionCard
              title="Delivery Instruction"
              description="Leave at the gate"
            />
          </div>
        </div>
      </Card>

      <EditAddressModal
        open={openSidebar}
        onClose={() => setOpenSidebar(false)}
        addresses={addresses}
  selectedAddress={selectedAddress ?? addresses[0]}
        onSelectAddress={setSelectedAddress}
      />
    </>
  );
}