"use client";

import Image from "next/image";
import Link from "next/link";

import {
  CalendarDays,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

import RatingStars from "./RatingStars";

interface Review {
  id: number;
  productId: number;
  productName: string;
  productImage: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
}

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({
  review,
}: ReviewCardProps) {
  return (
    <Card className="overflow-hidden p-6 transition-all duration-300 hover:shadow-xl">
      <div className="grid gap-6 lg:grid-cols-[140px_1fr]">
        {/* Product Image */}

        <div className="flex items-center justify-center rounded-2xl bg-green-50 p-4">
          <Image
            src={review.productImage}
            alt={review.productName}
            width={120}
            height={120}
            className="object-contain"
          />
        </div>

        {/* Content */}

        <div>
          {/* Product */}

          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {review.productName}
              </h2>

              <div className="mt-2">
                <RatingStars
                  rating={review.rating}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <CalendarDays size={16} />

              {review.date}
            </div>
          </div>

          {/* Title */}

          <h3 className="mt-5 text-lg font-semibold text-gray-900">
            {review.title}
          </h3>

          {/* Comment */}

          <p className="mt-3 leading-7 text-gray-600">
            {review.comment}
          </p>

          {/* Actions */}

          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="outline">
              <Pencil size={18} />

              Edit
            </Button>

            <Button
              variant="outline"
              className="border-red-200 text-red-600 hover:bg-red-50"
            >
              <Trash2 size={18} />

              Delete
            </Button>

            <Link
                href={`/account/reviews/write/${review.productId}`}
            >
              <Button>
                <Eye size={18} />

                View Product
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}