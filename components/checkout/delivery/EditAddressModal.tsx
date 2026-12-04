"use client";

import {  useState } from "react";
import { ArrowLeft, Plus, X } from "lucide-react";

import type { Address } from "@/data/addressData";

import AddressSearch from "./AddressSearch";
import AddressList from "./AddressList";
import AddAddressForm, {
  AddAddressFormValues,
} from "./AddAddressForm";

interface Props {
  open: boolean;
  onClose: () => void;

  addresses: Address[];

  selectedAddress: Address | null;

  onSelectAddress: (address: Address) => void;
}

export default function EditAddressModal({
  open,
  onClose,
  addresses,
  selectedAddress,
  onSelectAddress,
}: Props) {
  const [view, setView] = useState<"list" | "form">("list");

  const [search, setSearch] = useState("");


  const handleClose = () => {
      setView("list");
    setView("list");
    setSearch("");
    onClose();
  };

  const handleSelect = (address: Address) => {
    onSelectAddress(address);
    handleClose();
  };

  const handleSave = (data: AddAddressFormValues) => {
    console.log("Save Address", data);

    // TODO:
    // Call Add Address API
    // Update Address List

    setView("list");
  };

  return (
    <>
      {/* Overlay */}

      <div
        onClick={handleClose}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] transition-all duration-500 ${
          open
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      />

      {/* Drawer */}

      <aside
        className={`fixed right-0 top-0 z-50 flex h-screen w-full max-w-[580px] flex-col bg-white shadow-2xl transition-transform duration-500 ease-in-out ${
          open
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b px-6 py-5">
          <div className="flex items-center gap-3">
            {view === "form" && (
              <button
                onClick={() => setView("list")}
                className="rounded-lg p-2 transition hover:bg-gray-100"
              >
                <ArrowLeft size={20} />
              </button>
            )}

            <h2 className="text-2xl font-bold">
              {view === "list"
                ? "Saved Addresses"
                : "Add New Address"}
            </h2>
          </div>

          <button
            onClick={handleClose}
            className="rounded-lg p-2 transition hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* Body */}

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {view === "list" ? (
            <>
              <AddressSearch
                value={search}
                onChange={setSearch}
              />

              <div className="mt-6">
                <AddressList
                  addresses={addresses}
                  selectedAddress={selectedAddress}
                  search={search}
                  onSelectAddress={handleSelect}
                  onEdit={(address) => {
                    console.log("Edit", address);
                  }}
                  onDelete={(address) => {
                    console.log("Delete", address);
                  }}
                />
              </div>
            </>
          ) : (
            <AddAddressForm
               onCancel={handleClose}
              onSubmit={handleSave}
            />
          )}
        </div>

        {/* Footer */}

        {view === "list" && (
          <div className="border-t bg-white p-6">
            <button
              onClick={() => setView("form")}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-green-300 bg-green-50 py-4 text-base font-semibold text-green-700 transition hover:bg-green-100"
            >
              <Plus size={20} />

              Add New Address
            </button>
          </div>
        )}
      </aside>
    </>
  );
}