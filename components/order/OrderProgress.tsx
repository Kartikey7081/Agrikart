"use client";

import { Check } from "lucide-react";

interface OrderProgressProps {
  currentStep?: number;
}

const steps = [
  "Cart",
  "Address",
  "Payment",
  "Order Confirmed",
];

export default function OrderProgress({
  currentStep = 4,
}: OrderProgressProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1;

          const completed = stepNumber < currentStep;

          const active = stepNumber === currentStep;

          return (
            <div
              key={step}
              className="flex flex-1 items-center last:flex-none"
            >
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all
                    ${
                      completed || active
                        ? "border-green-600 bg-green-600 text-white"
                        : "border-gray-300 bg-white text-gray-400"
                    }`}
                >
                  {completed ? (
                    <Check size={20} />
                  ) : (
                    <span className="font-semibold">
                      {stepNumber}
                    </span>
                  )}
                </div>

                <span className="mt-3 text-sm font-medium text-gray-700">
                  {step}
                </span>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`mx-4 h-[2px] flex-1
                    ${
                      completed
                        ? "bg-green-600"
                        : "bg-gray-300"
                    }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}