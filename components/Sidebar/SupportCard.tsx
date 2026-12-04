"use client";

import { Headphones } from "lucide-react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function SupportCard() {
  return (
    <Card className="mt-6 text-black p-5">
      <h3 className="text-lg font-semibold">
        Need Help?
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        We were here to help you with your orders,
        returns and deliveries.
      </p>

      <Button
        className="mt-5 gap-2  w-full"
        variant="outline"
      >
        <Headphones size={18} />

         Contact Support
      </Button>
    </Card>
  );
}