"use client";

import { useRouter } from "next/navigation";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

import { useCartStore } from "@/store/cart-store";
import { getCartSummary } from "@/utils/cart-calculations";

export default function CheckoutButton() {
  const router = useRouter();

  const hydrated = useCartStore(
    (state) => state.hydrated
  );

  const items = useCartStore(
    (state) => state.items
  );

  if (!hydrated) return null;

  const summary = getCartSummary(items);

  const handleProceedToPay = () => {
    // TODO: Replace this with the order ID returned by your backend
    const orderId = "AK123456789";

    router.push(`/orders/${orderId}`);
  };

  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center gap-2 text-sm text-gray-600">
        <span>🔒</span>
        <span>100% Secure Checkout</span>
      </div>

      <Button
        onClick={handleProceedToPay}
        className="h-14 w-full rounded-2xl text-lg font-semibold"
        disabled={items.length === 0}
      >
        {items.length === 0
          ? "Cart is Empty"
          : `Proceed to Pay • ₹${summary.grandTotal.toLocaleString()}`}
      </Button>
    </Card>
  );
}