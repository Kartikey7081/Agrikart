"use client";

import {
  MessageSquare,
  Star,
  TrendingUp,
} from "lucide-react";

import Card from "@/components/ui/Card";

import RatingStars from "./RatingStars";

export default function ReviewStats() {
  return (
    <Card className="p-8">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Overall Rating */}

        <div className="flex flex-col items-center justify-center rounded-3xl bg-green-50 p-8">
          <h3 className="text-lg font-semibold text-gray-700">
            Overall Rating
          </h3>

          <div className="mt-5">
            <RatingStars
              rating={4.8}
              size={28}
              showValue
            />
          </div>

          <p className="mt-4 text-gray-500">
            Based on 18 Reviews
          </p>
        </div>

        {/* Summary */}

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3">
              <MessageSquare className="text-green-700" />

              <span className="font-medium text-gray-600">
                Total Reviews
              </span>
            </div>

            <h2 className="mt-5 text-4xl font-bold">
              18
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3">
              <Star
                fill="currentColor"
                className="text-yellow-500"
              />

              <span className="font-medium text-gray-600">
                Five Star Reviews
              </span>
            </div>

            <h2 className="mt-5 text-4xl font-bold">
              12
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="text-green-700" />

              <span className="font-medium text-gray-600">
                Positive Reviews
              </span>
            </div>

            <h2 className="mt-5 text-4xl font-bold">
              94%
            </h2>
          </div>
        </div>
      </div>

      {/* Distribution */}

      <div className="mt-10 border-t pt-8">
        <h3 className="mb-6 text-xl font-semibold">
          Rating Distribution
        </h3>

        <div className="space-y-5">
          {[
            { star: 5, count: 12, width: "90%" },
            { star: 4, count: 4, width: "60%" },
            { star: 3, count: 2, width: "30%" },
            { star: 2, count: 0, width: "8%" },
            { star: 1, count: 0, width: "5%" },
          ].map((item) => (
            <div
              key={item.star}
              className="flex items-center gap-5"
            >
              <div className="flex w-14 items-center gap-1 font-medium">
                {item.star}

                <Star
                  size={16}
                  fill="currentColor"
                  className="text-yellow-500"
                />
              </div>

              <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-green-600"
                  style={{
                    width: item.width,
                  }}
                />
              </div>

              <span className="w-10 text-right font-semibold">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}