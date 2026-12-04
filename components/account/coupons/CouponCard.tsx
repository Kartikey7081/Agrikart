"use client";

import { useState } from "react";

import {
  CalendarDays,
  Copy,
  Check,
  TicketPercent,
  Eye,
} from "lucide-react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

interface Coupon {
  id: number;
  code: string;
  title: string;
  description: string;
  status: "available" | "used" | "expired";
  expiry: string;
  minimumOrder: number;
  maximumDiscount: number;
}

interface CouponCardProps {
  coupon: Coupon;
}

export default function CouponCard({
  coupon,
}: CouponCardProps) {
  const [copied, setCopied] =
    useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(
      coupon.code
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const statusClasses = {
    available:
      "bg-green-100 text-green-700",
    used:
      "bg-gray-200 text-gray-700",
    expired:
      "bg-red-100 text-red-700",
  };

  return (
    <Card className="overflow-hidden border text-black border-gray-200 p-6 transition-all duration-300 hover:shadow-xl">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        {/* Left */}

        <div className="flex-1">
          {/* Code */}

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100">
              <TicketPercent
                size={28}
                className="text-green-700"
              />
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-wider">
                {coupon.code}
              </h2>

              <p className="text-sm text-gray-500">
                Coupon Code
              </p>
            </div>

            <span
              className={`ml-auto rounded-full px-4 py-1 text-sm font-semibold capitalize ${statusClasses[coupon.status]}`}
            >
              {coupon.status}
            </span>
          </div>

          {/* Title */}

          <h3 className="mt-6 text-xl font-semibold">
            {coupon.title}
          </h3>

          <p className="mt-2 leading-7 text-gray-600">
            {coupon.description}
          </p>

          {/* Details */}

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-sm text-gray-500">
                Minimum Order
              </p>

              <p className="font-semibold">
                ₹{coupon.minimumOrder}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Max Discount
              </p>

              <p className="font-semibold">
                ₹{coupon.maximumDiscount}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <CalendarDays
                size={18}
                className="text-orange-600"
              />

              <div>
                <p className="text-sm text-gray-500">
                  Valid Till
                </p>

                <p className="font-semibold">
                  {coupon.expiry}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right */}

        <div className="flex flex-col gap-3 lg:w-52">
          <Button
            variant="outline"
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <Check size={18} />
                Copied
              </>
            ) : (
              <>
                <Copy size={18} />
                Copy Code
              </>
            )}
          </Button>

          <Button variant="outline">
            <Eye size={18} />
            View Details
          </Button>

          {coupon.status ===
            "available" && (
            <Button>
              Apply Coupon
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}