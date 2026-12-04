"use client";

import Link from "next/link";

import {
  MessageSquareText,
  ShoppingBag,
  Package,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function EmptyReviews() {
  return (
    <Card className="p-12">
      <div className="mx-auto max-w-lg text-center">
        {/* Icon */}

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
          <MessageSquareText
            size={46}
            className="text-green-700"
          />
        </div>

        {/* Title */}

        <h2 className="mt-8 text-3xl font-bold text-gray-900">
          No Reviews Yet
        </h2>

        {/* Description */}

        <p className="mt-4 leading-7 text-gray-500">
          You havent reviewed any products yet.
          After purchasing a product, you can share
          your experience to help other farmers make
          better buying decisions.
        </p>

        {/* Actions */}

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/products">
            <Button>
              <ShoppingBag size={18} />
              Start Shopping
            </Button>
          </Link>

          <Link href="/account/orders">
            <Button variant="outline">
              <Package size={18} />
              View Orders
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}