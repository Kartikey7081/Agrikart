import {
  Clock3,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

const Delivery = () => {
  return (
    <div className="mt-5 p-6">

      <div className="grid gap-5 md:grid-cols-3">

        <div className="flex items-center gap-3">

          <Truck
            size={22}
            className="text-green-700"
          />

          <div>

            <p className="font-semibold text-gray-900">
              Free Delivery
            </p>

            <p className="text-sm text-gray-500">
              Across India
            </p>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <ShieldCheck
            size={22}
            className="text-green-700"
          />

          <div>

            <p className="font-semibold text-gray-900">
              Secure Payment
            </p>

            <p className="text-sm text-gray-500">
              100% Safe
            </p>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <RotateCcw
            size={22}
            className="text-green-700"
          />

          <div>

            <p className="font-semibold text-gray-900">
              Easy Returns
            </p>

            <p className="text-sm text-gray-500">
              7 Days
            </p>

          </div>

        </div>

      </div>

      <div className="mt-4 flex items-center gap-3 rounded-xl bg-green-50 p-4">

        <Clock3
          size={20}
          className="text-orange-600"
        />

        <span className="font-medium text-gray-700">
          Order within <strong>5h 32m</strong> for delivery by
          <span className="ml-1 text-green-700">
            Friday
          </span>
        </span>

      </div>

    </div>
  );
};

export default Delivery;