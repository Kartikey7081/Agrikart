"use client";

import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  size?: number;
  showValue?: boolean;
  readonly?: boolean;
  onChange?: (rating: number) => void;
}

export default function RatingStars({
  rating,
  size = 20,
  showValue = false,
  readonly = true,
  onChange,
}: RatingStarsProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={readonly}
            onClick={() => onChange?.(star)}
            className={
              readonly
                ? "cursor-default"
                : "cursor-pointer transition hover:scale-110"
            }
          >
            <Star
              size={size}
              fill={star <= rating ? "currentColor" : "none"}
              className={
                star <= rating
                  ? "text-yellow-500"
                  : "text-gray-300"
              }
            />
          </button>
        ))}
      </div>

      {showValue && (
        <span className="font-semibold text-gray-700">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}