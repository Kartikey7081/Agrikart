"use client";

import { useState } from "react";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

import RatingStars from "./RatingStars";
import ReviewImages from "./ReviewImages";

export default function ReviewForm() {
  const [rating, setRating] =
    useState(5);

  const [anonymous, setAnonymous] =
    useState(false);

  return (
    <div className="space-y-8">
      {/* Rating */}

      <section>
        <h2 className="text-xl font-semibold">
          Rate this Product
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Tap the stars to rate your experience.
        </p>

        <div className="mt-5">
          <RatingStars
            rating={rating}
            readonly={false}
            size={36}
            onChange={setRating}
            showValue
          />
        </div>
      </section>

      {/* Title */}

      <section>
        <Input
          label="Review Title"
          placeholder="Summarize your experience"
        />
      </section>

      {/* Review */}

      <section>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Review
        </label>

        <textarea
          rows={6}
          placeholder="Share your experience with this product..."
          className="
            w-full
            rounded-xl
            border
            border-gray-300
            px-4
            py-3
            outline-none
            transition
            focus:border-green-600
            focus:ring-2
            focus:ring-green-100
          "
        />
      </section>

      {/* Images */}

      <ReviewImages />

      {/* Anonymous */}

      <section className="flex items-center justify-between rounded-xl border border-gray-200 p-4">
        <div>
          <h3 className="font-semibold">
            Post as Anonymous
          </h3>

          <p className="text-sm text-gray-500">
            Hide your name from other customers.
          </p>
        </div>

        <input
          type="checkbox"
          checked={anonymous}
          onChange={() =>
            setAnonymous(!anonymous)
          }
          className="h-5 w-5 accent-green-700"
        />
      </section>

      {/* Submit */}

      <div className="flex justify-end">
        <Button className="px-8">
          Submit Review
        </Button>
      </div>
    </div>
  );
}