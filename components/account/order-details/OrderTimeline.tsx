"use client";

import {
  CheckCircle2,
  PackageCheck,
  Truck,
  Package,
  Home,
} from "lucide-react";

import Card from "@/components/ui/Card";

const steps = [
  {
    title: "Order Placed",
    date: "28 Jul 2026",
    icon: Package,
    completed: true,
  },
  {
    title: "Confirmed",
    date: "28 Jul 2026",
    icon: CheckCircle2,
    completed: true,
  },
  {
    title: "Shipped",
    date: "29 Jul 2026",
    icon: Truck,
    completed: true,
  },
  {
    title: "Out for Delivery",
    date: "30 Jul 2026",
    icon: PackageCheck,
    completed: true,
  },
  {
    title: "Delivered",
    date: "30 Jul 2026",
    icon: Home,
    completed: true,
  },
];

export default function OrderTimeline() {
  return (
    <Card className="p-6 lg:p-8">
      <h2 className="text-xl font-semibold">
        Order Timeline
      </h2>

      {/* Desktop */}
      <div className="mt-10 hidden lg:flex">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="relative flex flex-1 flex-col items-center"
            >
              {index !== steps.length - 1 && (
                <div className="absolute left-1/2 top-5 h-1 w-full bg-green-200">
                  <div className="h-full w-full bg-green-600" />
                </div>
              )}

              <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white">
                <Icon size={20} />
              </div>

              <h3 className="mt-4 text-center text-sm font-semibold">
                {step.title}
              </h3>

              <p className="mt-1 text-center text-xs text-gray-500">
                {step.date}
              </p>
            </div>
          );
        })}
      </div>

      {/* Mobile */}
      <div className="mt-8 space-y-6 lg:hidden">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white">
                  <Icon size={18} />
                </div>

                <div className="mt-1 h-full w-0.5 bg-green-200 last:hidden" />
              </div>

              <div>
                <h3 className="font-semibold">
                  {step.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {step.date}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}