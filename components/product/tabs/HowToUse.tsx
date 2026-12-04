import { CheckCircle2 } from "lucide-react";

interface HowToUseProps {
  steps: string[];
}

const HowToUse = ({
  steps,
}: HowToUseProps) => {
  return (
    <div>

      <h2 className="text-xl lg:text-2xl font-bold text-gray-900">
        How To Use
      </h2>

      <div className="mt-6 space-y-4">

        {steps.map((step, index) => (

          <div
            key={index}
            className="flex items-start gap-3"
          >

            <CheckCircle2
              className="mt-1 text-green-600"
              size={20}
            />

            <p className="text-gray-700">
              {step}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
};

export default HowToUse;