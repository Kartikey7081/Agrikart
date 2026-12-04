"use client";

import { useRouter } from "next/navigation";

import Button from "@/components/ui/Button";

export default function OrderActions() {
  const router = useRouter();

  return (
    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
      <Button
        //variant="outline"
        className="h-12 bg-green-700 hover:bg-green-800  px-8"
        onClick={() => router.push("/products")}
      >
        Continue Shopping
      </Button>

      <Button
        className="h-12 bg-green-700 hover:bg-green-800 px-8"
        onClick={() => router.push("/account/orders")}
      >
        View My Orders
      </Button>
    </div>
  );
}