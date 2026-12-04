"use client";

import {
  CalendarDays,
  CircleDollarSign,
  TicketPercent,
  ShoppingCart,
  X,
  Copy,
  Check,
} from "lucide-react";

import { useState } from "react";

import Button from "@/components/ui/Button";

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

interface CouponDetailsModalProps {
  open: boolean;
  onClose: () => void;
  coupon: Coupon | null;
}

export default function CouponDetailsModal({
  open,
  onClose,
  coupon,
}: CouponDetailsModalProps) {
  const [copied, setCopied] =
    useState(false);

  if (!open || !coupon) return null;

  const copyCoupon = async () => {
    await navigator.clipboard.writeText(
      coupon.code
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">
      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl">
        {/* Header */}

        <div className="flex items-center justify-between border-b p-6">
          <div>
            <h2 className="text-2xl font-bold">
              Coupon Details
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              View complete coupon information.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* Content */}

        <div className="space-y-6 p-6">
          {/* Coupon Code */}

          <div className="rounded-2xl bg-green-50 p-6 text-center">
            <p className="text-sm text-gray-500">
              Coupon Code
            </p>

            <h2 className="mt-2 text-4xl font-bold tracking-widest text-green-700">
              {coupon.code}
            </h2>
          </div>

          {/* Description */}

          <div>
            <h3 className="text-lg font-semibold">
              {coupon.title}
            </h3>

            <p className="mt-2 text-gray-600">
              {coupon.description}
            </p>
          </div>

          {/* Information */}

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border p-5">
              <ShoppingCart className="mb-3 text-green-700" />

              <p className="text-sm text-gray-500">
                Minimum Order
              </p>

              <p className="mt-2 font-semibold">
                ₹{coupon.minimumOrder}
              </p>
            </div>

            <div className="rounded-xl border p-5">
              <CircleDollarSign className="mb-3 text-blue-700" />

              <p className="text-sm text-gray-500">
                Max Discount
              </p>

              <p className="mt-2 font-semibold">
                ₹{coupon.maximumDiscount}
              </p>
            </div>

            <div className="rounded-xl border p-5">
              <CalendarDays className="mb-3 text-orange-700" />

              <p className="text-sm text-gray-500">
                Valid Till
              </p>

              <p className="mt-2 font-semibold">
                {coupon.expiry}
              </p>
            </div>
          </div>

          {/* Terms */}

          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Terms & Conditions
            </h3>

            <ul className="list-disc space-y-2 pl-5 text-gray-600">
              <li>
                Valid on eligible products only.
              </li>

              <li>
                One coupon can be used per order.
              </li>

              <li>
                Cannot be combined with another coupon.
              </li>

              <li>
                Valid until the expiry date.
              </li>

              <li>
                Applicable only on orders above the
                minimum order value.
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}

        <div className="flex flex-col gap-3 border-t p-6 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={copyCoupon}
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

          {coupon.status ===
            "available" && (
            <Button>
              <TicketPercent size={18} />
              Apply Coupon
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}