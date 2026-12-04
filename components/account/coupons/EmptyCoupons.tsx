"use client";

import Link from "next/link";

import {
  TicketPercent,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function EmptyCoupons() {
  return (
    <Card className="p-12">
      <div className="mx-auto max-w-xl text-center">
        {/* Icon */}

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
          <TicketPercent
            size={46}
            className="text-green-700"
          />
        </div>

        {/* Title */}

        <h2 className="mt-8 text-3xl font-bold text-gray-900">
          No Coupons Available
        </h2>

        {/* Description */}

        <p className="mt-4 leading-7 text-gray-500">
          You do not have any active coupons at the moment.
          Keep shopping to unlock exciting discounts and
          seasonal offers from AgriKart.
        </p>

        {/* Actions */}

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/products">
            <Button>
              <ShoppingBag size={18} />

              Browse Products
            </Button>
          </Link>

          <Link href="/">
            <Button variant="outline">
              <ArrowRight size={18} />

              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}