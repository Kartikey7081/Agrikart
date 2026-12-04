"use client";

import {
  Wallet,
  TicketPercent,
  BadgeCheck,
  Clock3,
} from "lucide-react";

import Card from "@/components/ui/Card";

export default function CouponStats() {
  return (
    <Card className="p-8">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {/* Total Savings */}

        <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700">
                Total Savings
              </p>

              <h2 className="mt-3 text-4xl font-bold text-gray-900">
                ₹2,850
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Saved using coupons
              </p>
            </div>

            <div className="rounded-2xl bg-green-100 p-4">
              <Wallet
                size={30}
                className="text-green-700"
              />
            </div>
          </div>
        </div>

        {/* Available */}

        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700">
                Available
              </p>

              <h2 className="mt-3 text-4xl font-bold text-gray-900">
                12
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Ready to use
              </p>
            </div>

            <div className="rounded-2xl bg-blue-100 p-4">
              <TicketPercent
                size={30}
                className="text-blue-700"
              />
            </div>
          </div>
        </div>

        {/* Used */}

        <div className="rounded-2xl border border-purple-200 bg-purple-50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-700">
                Used
              </p>

              <h2 className="mt-3 text-4xl font-bold text-gray-900">
                4
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Successfully redeemed
              </p>
            </div>

            <div className="rounded-2xl bg-purple-100 p-4">
              <BadgeCheck
                size={30}
                className="text-purple-700"
              />
            </div>
          </div>
        </div>

        {/* Expiring */}

        <div className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-700">
                Expiring Soon
              </p>

              <h2 className="mt-3 text-4xl font-bold text-gray-900">
                2
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Do not miss them
              </p>
            </div>

            <div className="rounded-2xl bg-orange-100 p-4">
              <Clock3
                size={30}
                className="text-orange-700"
              />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}