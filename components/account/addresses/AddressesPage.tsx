"use client";

import { useState } from "react";

import AddAddressForm from "@/components/checkout/delivery/AddAddressForm";
import Container from "@/components/layout/Container";
import AccountSidebar from "@/components/Sidebar/AccountSidebar";
import Button from "@/components/ui/Button";

import { addresses } from "@/data/addressData";

import {
  Address,
  AddAddressFormValues,
} from "@/types/address";

import {
  addressToFormValues,
  formValuesToAddress,
} from "@/utils/address";

import AddressStats from "./AddressStats";
import AddressFilters from "./AddressFilters";
import AddressCard from "./AddressCard";
import EmptyAddresses from "./EmptyAddresses";
import DeleteAddressModal from "./DeleteAddressModal";

export default function AddressesPage() {
  /**
   * Address list
   *
   * Initially comes from addressData.ts.
   *
   * Later this can be replaced with API data.
   */
  const [addressList, setAddressList] =
    useState<Address[]>(addresses);

  /**
   * Currently selected address.
   *
   * null = adding a new address
   * object = editing an existing address
   */
  const [selectedAddress, setSelectedAddress] =
    useState<Address | null>(null);

  /**
   * Add/Edit drawer state
   */
  const [openDrawer, setOpenDrawer] =
    useState(false);

  /**
   * Delete modal state
   */
  const [deleteModalOpen, setDeleteModalOpen] =
    useState(false);

  /**
   * Open Add Address
   */
  const handleAddAddress = () => {
    setSelectedAddress(null);
    setOpenDrawer(true);
  };

  /**
   * Open Edit Address
   */
  const handleEditAddress = (
    address: Address
  ) => {
    setSelectedAddress(address);
    setOpenDrawer(true);
  };

  /**
   * Save Address
   *
   * Handles both:
   *
   * ADD
   * EDIT
   */
  const handleSaveAddress = (
    data: AddAddressFormValues
  ) => {
    /**
     * ADD
     */
    if (!selectedAddress) {
      const newAddress =
        formValuesToAddress(
          data,
          crypto.randomUUID()
        );

      setAddressList((current) => {
        /**
         * If new address is default,
         * remove default from previous addresses.
         */
        const updatedAddresses =
          data.isDefault
            ? current.map((address) => ({
                ...address,
                isDefault: false,
              }))
            : current;

        return [
          ...updatedAddresses,
          newAddress,
        ];
      });
    }

    /**
     * EDIT
     */
    else {
      const updatedAddress =
        formValuesToAddress(
          data,
          selectedAddress.id
        );

      setAddressList((current) => {
        return current.map((address) => {
          /**
           * If editing this address,
           * replace it.
           */
          if (
            address.id ===
            selectedAddress.id
          ) {
            return updatedAddress;
          }

          /**
           * If edited address becomes default,
           * remove default from others.
           */
          if (data.isDefault) {
            return {
              ...address,
              isDefault: false,
            };
          }

          return address;
        });
      });
    }

    /**
     * Close drawer
     */
    setOpenDrawer(false);

    /**
     * Clear selected address
     */
    setSelectedAddress(null);
  };

  /**
   * Delete Address
   */
  const handleDeleteAddress = () => {
    if (!selectedAddress) return;

    /**
     * Don't delete default address.
     *
     * You can change this business rule later.
     */
    if (selectedAddress.isDefault) {
      return;
    }

    setAddressList((current) =>
      current.filter(
        (address) =>
          address.id !== selectedAddress.id
      )
    );

    setSelectedAddress(null);
    setDeleteModalOpen(false);
  };

  /**
   * Set Address as Default
   */
  const handleSetDefault = (
    addressId: string
  ) => {
    setAddressList((current) =>
      current.map((address) => ({
        ...address,
        isDefault:
          address.id === addressId,
      }))
    );
  };

  /**
   * Empty state
   */
  const hasAddresses =
    addressList.length > 0;

  return (
    <section className="bg-gray-50 py-10">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}

          <AccountSidebar />

          {/* Main Content */}

          <div>
            {/* Header */}

            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900">
                My Addresses
              </h1>

              <p className="mt-2 text-gray-500">
                Manage all your saved delivery
                addresses.
              </p>
            </div>

            {/* Stats */}

            <AddressStats />

            {/* Filters */}

            <div className="mt-6">
             <Button
  onClick={() => {
    setSelectedAddress(null);
    setOpenDrawer(true);
  }}
>
  + Add New Address
</Button>
            
            </div>

            {/* Address List */}

            <div className="mt-8 space-y-6">
              {hasAddresses ? (
                addressList.map(
                  (address) => (
                    <AddressCard
                      key={address.id}
                      address={address}
                      onEdit={() =>
                        handleEditAddress(
                          address
                        )
                      }
                      onDelete={() => {
                        setSelectedAddress(
                          address
                        );

                        setDeleteModalOpen(
                          true
                        );
                      }}
                      onSetDefault={() =>
                        handleSetDefault(
                          address.id
                        )
                      }
                    />
                  )
                )
              ) : (
                <EmptyAddresses
                  onAddAddress={
                    handleAddAddress
                  }
                />
              )}
            </div>

            {/* Add / Edit Drawer */}

            {openDrawer && (
              <div className="fixed inset-0 z-50">
                {/* Overlay */}

                <button
                  type="button"
                  aria-label="Close address drawer"
                  onClick={() => {
                    setOpenDrawer(false);
                    setSelectedAddress(
                      null
                    );
                  }}
                  className="absolute inset-0 h-full w-full cursor-default bg-black/40"
                />

                {/* Drawer */}

                <div className="absolute right-0 top-0 h-full w-full max-w-xl overflow-y-auto bg-white shadow-2xl">
                  <div className="p-6 sm:p-8">
                    {/* Drawer Header */}

                    <div className="mb-8 flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                          {selectedAddress
                            ? "Edit Address"
                            : "Add New Address"}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                          {selectedAddress
                            ? "Update your delivery address details."
                            : "Add a new delivery address to your account."}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setOpenDrawer(
                            false
                          );

                          setSelectedAddress(
                            null
                          );
                        }}
                        className="rounded-xl px-3 py-2 text-2xl text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                        aria-label="Close"
                      >
                        ×
                      </button>
                    </div>

                    {/* Existing AddAddressForm */}

                    <AddAddressForm
                      initialValues={
                        selectedAddress
                          ? addressToFormValues(
                              selectedAddress
                            )
                          : undefined
                      }
                      onCancel={() => {
                        setOpenDrawer(
                          false
                        );

                        setSelectedAddress(
                          null
                        );
                      }}
                      onSubmit={
                        handleSaveAddress
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Delete Modal */}

            <DeleteAddressModal
              open={deleteModalOpen}
              address={selectedAddress}
              onClose={() => {
                setDeleteModalOpen(
                  false
                );

                setSelectedAddress(
                  null
                );
              }}
              onDelete={
                handleDeleteAddress
              }
            />
          </div>
        </div>
      </Container>
    </section>
  );
}