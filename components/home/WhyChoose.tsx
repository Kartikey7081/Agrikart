import Container from "../common/Container";
import FeatureCard from "../cards/FeatureCard";

import { features } from "@/data/features";

const WhyChoose = () => {
  return (
    <section className="bg-[#f8faf7] py-20">

      <Container>

        <div className="mx-auto mb-14 max-w-2xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[4px] text-green-700">
            Why Choose AgriKart
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Trusted by Thousands of Farmers
          </h2>

          <p className="mt-4 text-lg text-gray-500">
            We provide genuine seeds, fertilizers and pesticides with fast
            delivery and expert farming support.
          </p>

        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
            />
          ))}

        </div>

      </Container>

    </section>
  );
};

export default WhyChoose;