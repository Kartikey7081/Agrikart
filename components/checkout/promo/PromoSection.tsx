import Card from "@/components/ui/Card";

import PromoCard from "./PromoCard";
import RewardCard from "./RewardCard";

export default function PromoSection() {
  return (
    <Card className="p-6">
      <h2 className="mb-6 text-3xl font-bold text-green-700">
        Promos & Rewards
      </h2>

      <div className="space-y-3">
        <PromoCard />

        <RewardCard />
      </div>
    </Card>
  );
}