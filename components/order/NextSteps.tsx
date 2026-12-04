"use client";

import Card from "@/components/ui/Card";

import {
  CircleCheck,
  Package,
  Truck,
} from "lucide-react";

const steps = [
  {
    icon: CircleCheck,
    title: "Order Confirmed",
    description:
      "We've received your order successfully.",
  },
  {
    icon: Package,
    title: "Preparing Your Order",
    description:
      "Our team is packing your products.",
  },
  {
    icon: Truck,
    title: "Out for Delivery",
    description:
      "You'll receive tracking details once shipped.",
  },
];

export default function NextSteps() {
  return (
    <Card className="p-4">
      <h2 className="mb-4 text-lg font-bold">
        Whats Next?
      </h2>

      <div className="space-y-3">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="flex gap-4"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100">
                <Icon
                  size={18}
                  className="text-green-700"
                />
              </div>

              <div>
                <h3 className="font-semibold">
                  {step.title}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}