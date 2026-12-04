import { Star, CheckCircle } from "lucide-react";

interface RatingProps {
  rating: number;
  reviews: number;
  stock: boolean;
}

const Rating = ({
  rating,
  reviews,
  stock,
}: RatingProps) => {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-3">

      <div className="flex items-center gap-1 rounded-full bg-green-600 px-3 py-1 text-white">

        <Star
          size={16}
          fill="currentColor"
        />

        <span className="">
          {rating}
        </span>

      </div>

      <span className="text-gray-600">
        ({reviews} Reviews)
      </span>

      <div className="flex items-center gap-2 text-green-700">

        <CheckCircle size={15} />

        <span className="font-semibold">
          {stock ? "In Stock" : "Out Of Stock"}
        </span>

      </div>

    </div>
  );
};

export default Rating;