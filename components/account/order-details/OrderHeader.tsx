"use client";

import Link from "next/link";

import {
  ArrowLeft,
  Download,
  RotateCcw,
  CircleCheckBig,
} from "lucide-react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

interface OrderHeaderProps {
  orderId: string;
}

export default function OrderHeader({
  orderId,
}: OrderHeaderProps) {
  return (
    <>
      <Link
        href="/account/orders"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-green-700"
      >
        <ArrowLeft size={18} />

        Back to Orders
      </Link>

      <Card className="mt-6 p-6 lg:p-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          {/* Left */}

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold">
                Order # {orderId}
              </h1>

              <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                <CircleCheckBig size={16} />

                Delivered
              </span>
            </div>

            <p className="mt-4 text-gray-500">
              Placed on
              <span className="ml-2 font-medium text-gray-800">
                28 July 2026
              </span>
            </p>

            <p className="mt-2 text-gray-500">
              Delivered on
              <span className="ml-2 font-medium text-gray-800">
                30 July 2026
              </span>
            </p>

            <div className="mt-6">
              <p className="text-sm text-gray-500">
                Total Amount
              </p>

              <h2 className="mt-1 text-3xl font-bold text-green-700">
                ₹2,450
              </h2>
            </div>
          </div>

          {/* Right */}

          <div className="flex flex-wrap gap-3">
            <Button>
              <Download size={18} />

              Download Invoice
            </Button>

            <Button variant="outline">
              <RotateCcw size={18} />

              Buy Again
            </Button>
          </div>
        </div>
      </Card>
    </>
  );
}