"use client";

import Button from "@/components/ui/Button";
import Link from "next/link";

interface OrderActionsProps {
  orderId: string;
}

export default function OrderActions({
  orderId,
}: OrderActionsProps) {
    console.log("hello......"+orderId)

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <Button>
        Track Order
      </Button>

    <Link href={`/account/orders/${orderId}`}>
        <Button variant="outline">
          View Details
        </Button>
      </Link>

      <Button variant="outline">
        Buy Again
      </Button>
    </div>
  );
}