import { Check } from "lucide-react";

interface FeatureChipsProps {
  features: string[];
}

const FeatureChips = ({
  features,
}: FeatureChipsProps) => {
  return (
    <div className="mt-4 flex flex-wrap gap-3">

      {features.map((feature) => (

        <div
          key={feature}
          className="flex items-center gap-2 rounded-full bg-green-100 px-4 py-1"
        >
          <Check
            size={14}
            className="text-green-700"
          />

          <span className="text-xs font-medium text-green-800">
            {feature}
          </span>

        </div>

      ))}

    </div>
  );
};

export default FeatureChips;