"use client";

import Card from "@/components/ui/Card";
import { BadgeCheck } from "lucide-react";

interface OrderSuccessHeroProps {
  orderId: string;
  orderDate: string;
}

export default function OrderSuccessHero({
  orderId,
  orderDate,
}: OrderSuccessHeroProps) {
  return (
    <Card className="mb-8 overflow-hidden border border-green-200 bg-gradient-to-r from-green-50 via-green-50/50 to-white p-8">
      <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
        {/* Left */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          {/* Success Icon */}
          <div className="relative flex h-25 w-25 shrink-0 items-center justify-center rounded-full bg-green-600">
            <BadgeCheck
              size={50}
              className="text-white"
            />

            {/* Decorative Dots */}
            <span className="absolute -top-3 left-4 h-3 w-3 rounded-full bg-orange-400"></span>
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-green-500"></span>
            <span className="absolute -bottom-2 left-8 h-3 w-3 rounded-full bg-yellow-400"></span>
            <span className="absolute bottom-4 -right-3 h-2 w-2 rounded-full bg-orange-500"></span>
          </div>

          {/* Message */}
          <div>
            <h1 className="text-3xl font-bold text-green-700">
              Order Placed Successfully!
            </h1>

            <p className="mt-4 text-lg text-gray-700">
              Thank you for shopping with AgriKart.
            </p>

            <p className="mt-2 text-gray-500">
              We have received your order and will
              notify you once it is shipped.
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="rounded-2xl bg-white/80 p-6 shadow-sm backdrop-blur">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">
                Order ID
              </p>

              <p className="mt-1 text-xl font-bold text-green-700">
                #{orderId}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Order Date
              </p>

              <p className="mt-1 font-medium text-gray-900">
                {orderDate}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}