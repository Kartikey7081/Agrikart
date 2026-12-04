interface PriceProps {
  price: number;
  originalPrice: number;
}

const Price = ({
  price,
  originalPrice,
}: PriceProps) => {
  const discount = Math.round(
    ((originalPrice - price) / originalPrice) * 100
  );

  return (
    <div className="mt-4 flex items-center gap-2">

      <span className="text-3xl font-bold text-green-700">
        ₹{price}
      </span>

      <span className="text-xl text-gray-400 line-through">
        ₹{originalPrice}
      </span>

      <span className="rounded-full bg-red-100 px-4 py-1 font-semibold text-red-600">
        {discount}% OFF
      </span>

    </div>
  );
};

export default Price;