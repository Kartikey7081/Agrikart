"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

interface OrderedProductCardProps {
  image: string;
  name: string;
  quantity: number;
  price: number;
}

export default function OrderedProductCard({
  image,
  name,
  quantity,
  price,
}: OrderedProductCardProps) {
  return (
    <Card className="p-5">
      <div className="flex flex-col gap-5 md:flex-row md:items-center">
        {/* Product Image */}

        <div className="flex justify-center md:block">
          <Image
            src={image}
            alt={name}
            width={110}
            height={110}
            className="rounded-2xl border object-contain"
          />
        </div>

        {/* Product Info */}

        <div className="flex-1">
          <h3 className="text-lg font-semibold">
            {name}
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Quantity : {quantity}
          </p>

          <h4 className="mt-4 text-2xl font-bold text-green-700">
            ₹{price}
          </h4>
        </div>

        {/* Actions */}

        <div className="flex flex-col gap-3 md:w-48">
          <Button>
            Buy Again
          </Button>

          <Button variant="outline">
            Write Review
          </Button>

          <Link
            href="/products/demo"
            className="flex items-center justify-center gap-2 text-sm font-medium text-green-700"
          >
            View Product

            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </Card>
  );
}