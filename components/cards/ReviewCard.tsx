import Image from "next/image";
import { Quote, Star } from "lucide-react";

import { Review } from "@/types/review";

interface Props {
  review: Review;
}

const ReviewCard = ({ review }: Props) => {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-5 md:p-6 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-green-600 hover:shadow-xl">

      {/* User */}

      <div className="flex items-center gap-4">

        <div className="overflow-hidden rounded-full border-2 border-green-600">

          <Image
            src={review.image}
            alt={review.name}
            width={80}
            height={80}
            loading="lazy"
className="h-16 w-16 md:h-20 md:w-20 object-cover"          />

        </div>

        <div>

          <h3 className="text-lg font-semibold text-gray-900">
            {review.name}
          </h3>

          <p className="text-sm text-gray-500">
            {review.location}
          </p>

        </div>

      </div>

      {/* Rating */}

      <div className="mt-5 mb-2 flex items-center gap-1">

        {Array.from({ length: review.rating }).map((_, index) => (

          <Star
            key={index}
            size={18}
            fill="#FACC15"
            className="text-yellow-400"
          />

        ))}

      </div>

      {/* Quote */}

      <Quote
        size={22}
        className="mt-2 text-green-600 opacity-60"
      />

      {/* Review */}

      <p className="mt-3 flex-1 text-sm italic leading-6 text-gray-600 md:text-[15px] md:leading-7">
        {review.review}
      </p>

    </div>
  );
};

export default ReviewCard;