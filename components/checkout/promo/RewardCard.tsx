import { ChevronRight, Gift } from "lucide-react";

export default function RewardCard() {
  return (
    <button
      className="
        flex
        w-full
        items-center
        justify-between
        rounded-2xl
        border
        border-gray-200
        p-5
        transition-all
        duration-300
        hover:border-purple-500
        hover:shadow-md
      "
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
          <Gift
            size={22}
            className="text-purple-700"
          />
        </div>

        <div className="text-left">
          <h3 className="font-semibold text-gray-900">
            Rewards
          </h3>

          <p className="text-sm text-gray-500">
            Earn points & redeem exciting offers
          </p>
        </div>
      </div>

      <ChevronRight
        size={20}
        className="text-gray-400"
      />
    </button>
  );
}