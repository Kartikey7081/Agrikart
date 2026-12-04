import { Star } from "lucide-react";

interface Review {
  name: string;
  rating: number;
  comment: string;
}

interface ReviewsProps {
  reviews: Review[];
}

const Reviews = ({
  reviews,
}: ReviewsProps) => {
  return (
    <div>

      <h2 className="text-2xl font-bold text-gray-900">
        Customer Reviews
      </h2>

      <div className="mt-6 space-y-6">

        {reviews.map((review, index) => (

          <div
            key={index}
            className="rounded-2xl border border-gray-200 p-5"
          >

            <div className="flex items-center justify-between">

              <h3 className="font-semibold text-gray-900">
                {review.name}
              </h3>

              <div className="flex items-center gap-1 text-yellow-500">

                <Star
                  size={16}
                  fill="currentColor"
                />

                {review.rating}

              </div>

            </div>

            <p className="mt-3 text-gray-600">
              {review.comment}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Reviews;