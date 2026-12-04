"use client";

import {
  RotateCcw,
  Truck,
  XCircle,
} from "lucide-react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

interface OrderActionsProps {
  status:
    | "Processing"
    | "Confirmed"
    | "Shipped"
    | "Delivered"
    | "Cancelled"
    | "Returned";
}

export default function OrderActions({
  status,
}: OrderActionsProps) {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold">
        Order Actions
      </h2>

      <div className="mt-6 flex flex-wrap gap-3">
        {(status === "Processing" ||
          status === "Confirmed" ||
          status === "Shipped") && (
          <>
            <Button>
              <Truck size={18} />
              Track Order
            </Button>

            <Button variant="outline">
              <XCircle size={18} />
              Cancel Order
            </Button>
          </>
        )}

        {status === "Delivered" && (
          <>
            <Button>
              <RotateCcw size={18} />
              Buy Again
            </Button>
          </>
        )}

        {status === "Cancelled" && (
          <Button>
            <RotateCcw size={18} />
            Reorder
          </Button>
        )}

        {status === "Returned" && (
          <Button>
            <RotateCcw size={18} />
            Buy Again
          </Button>
        )}
      </div>
    </Card>
  );
}