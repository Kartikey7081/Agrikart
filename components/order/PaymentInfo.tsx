"use client";

import Card from "@/components/ui/Card";
import { BadgeCheck, CreditCard } from "lucide-react";

interface PaymentInfoProps {
  paymentMethod: string;
  paymentStatus: string;
}

export default function PaymentInfo({
  paymentMethod,
  paymentStatus,
}: PaymentInfoProps) {
  return (
    <Card className="p-4">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100">
          <CreditCard
            size={18}
            className="text-blue-700"
          />
        </div>

        <h2 className="text-lg font-bold">
          Payment Information
        </h2>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-gray-500">
            Method
          </span>

          <span className="font-semibold">
            {paymentMethod}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-500">
            Status
          </span>

          <span className="flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
            <BadgeCheck size={15} />
            {paymentStatus}
          </span>
        </div>
      </div>
    </Card>
  );
}