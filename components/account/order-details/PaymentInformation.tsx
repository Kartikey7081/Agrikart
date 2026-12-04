"use client";

import {
  CreditCard,
  BadgeCheck,
  Receipt,
} from "lucide-react";

import Card from "@/components/ui/Card";

export default function PaymentInformation() {
  return (
    <Card className="h-full p-6">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
          <CreditCard size={20} />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Payment Information
          </h2>

          <p className="text-sm text-gray-500">
            Payment details
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Payment Method
            </p>

            <p className="mt-1 font-semibold">
              UPI Payment
            </p>
          </div>

          <CreditCard
            size={22}
            className="text-gray-400"
          />
        </div>

        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Transaction ID
            </p>

            <p className="mt-1 font-semibold">
              TXN248563214
            </p>
          </div>

          <Receipt
            size={22}
            className="text-gray-400"
          />
        </div>

        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Payment Status
            </p>

            <p className="mt-1 font-semibold text-green-700">
              Paid
            </p>
          </div>

          <BadgeCheck
            size={22}
            className="text-green-600"
          />
        </div>
      </div>
    </Card>
  );
}