"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";

import { paymentMethods } from "@/data/payment-methods";

import PaymentList from "./PaymentList";


export default function PaymentDropdown() {
  const [open, setOpen] = useState(false);

    const [selected, setSelected] = useState(
        paymentMethods[0]
    );
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="
          flex
          w-full
          items-center
          justify-between
          rounded-2xl
          border
          border-gray-200
          px-5
          py-4
          transition-all
          hover:border-green-600
        "
      >
        <div className="flex items-center gap-3">
          <Image
            src={selected.logo}
            alt={selected.name}
            width={40}
            height={24}
          />

          <span className="font-semibold">
            {selected.name}
          </span>
        </div>

        {open ? (
          <ChevronUp />
        ) : (
          <ChevronDown />
        )}
      </button>

      {open && (
        <div
          className="
            mt-3
            overflow-hidden
            rounded-2xl
            border
            border-gray-200
            bg-white
            py-2
            shadow-lg
          "
        >
       <PaymentList
  selected={selected}
  onSelect={(method) => {
    setSelected(method);
    setOpen(false);
  }}
/>
        </div>
      )}
    </div>
  );
}