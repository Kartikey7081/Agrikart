"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { Address } from "@/types/address";

interface AddressStore {
  addresses: Address[];

  selectedAddress: Address | null;

  hydrated: boolean;

  setHydrated: (value: boolean) => void;

  addAddress: (address: Address) => void;

  updateAddress: (address: Address) => void;

  deleteAddress: (id: string) => void;

  selectAddress: (id: string) => void;

  clearAddresses: () => void;
}

export const useAddressStore = create<AddressStore>()(
  persist(
    (set) => ({
      hydrated: false,

      addresses: [],

      selectedAddress: null,

      setHydrated: (value) =>
        set({
          hydrated: value,
        }),

      addAddress: (address) =>
        set((state) => {
          const addresses = state.addresses.map((item) => ({
            ...item,
            isDefault: false,
          }));

          return {
            addresses: [...addresses, address],
            selectedAddress: address,
          };
        }),

      updateAddress: (address) =>
        set((state) => ({
          addresses: state.addresses.map((item) =>
            item.id === address.id ? address : item
          ),

          selectedAddress:
            state.selectedAddress?.id === address.id
              ? address
              : state.selectedAddress,
        })),

      deleteAddress: (id) =>
        set((state) => {
          const addresses = state.addresses.filter(
            (item) => item.id !== id
          );

          return {
            addresses,
            selectedAddress:
              state.selectedAddress?.id === id
                ? addresses[0] ?? null
                : state.selectedAddress,
          };
        }),

      selectAddress: (id) =>
        set((state) => ({
          selectedAddress:
            state.addresses.find(
              (item) => item.id === id
            ) ?? null,
        })),

      clearAddresses: () =>
        set({
          addresses: [],
          selectedAddress: null,
        }),
    }),
    {
      name: "agrikart-address-storage",

      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);