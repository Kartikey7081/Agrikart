"use client";

import Card from "@/components/ui/Card";
import PaymentDropdown from "./PaymentDropdown";

export default function PaymentSection() {
  return (
    <Card className="p-6">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-900">
          Payment Method
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Select your preferred payment option
        </p>
      </div>

      <PaymentDropdown />
    </Card>
  );
}