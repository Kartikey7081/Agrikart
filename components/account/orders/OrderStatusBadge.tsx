"use client";

import clsx from "clsx";

interface OrderStatusBadgeProps {
  status:
    | "Processing"
    | "Confirmed"
    | "Shipped"
    | "Delivered"
    | "Cancelled"
    | "Returned";
}

export default function OrderStatusBadge({
  status,
}: OrderStatusBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",

        status === "Delivered" &&
          "bg-green-100 text-green-700",

        status === "Processing" &&
          "bg-yellow-100 text-yellow-700",

        status === "Confirmed" &&
          "bg-blue-100 text-blue-700",

        status === "Shipped" &&
          "bg-indigo-100 text-indigo-700",

        status === "Cancelled" &&
          "bg-red-100 text-red-700",

        status === "Returned" &&
          "bg-gray-200 text-gray-700"
      )}
    >
      {status}
    </span>
  );
}