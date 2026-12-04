import {
  BadgeCheck,
  Truck,
  IndianRupee,
  Headphones,
  Leaf,
  Users,
} from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "100% Genuine Products",
    description: "We offer only original and high-quality products.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick and safe delivery across India.",
  },
  {
    icon: IndianRupee,
    title: "Best Prices",
    description: "Competitive prices and great offers for farmers.",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description: "Agriculture experts are always here to help.",
  },
  {
    icon: Leaf,
    title: "Eco Friendly",
    description: "Promoting sustainable and eco-friendly farming.",
  },
  {
    icon: Users,
    title: "Trusted by Farmers",
    description: "Thousands of farmers trust AgriKart.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="border-y bg-white py-10">

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mb-10 text-center">

          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose AgriKart?
          </h2>

          <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-green-600" />

        </div>

        {/* Features */}

        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-3 lg:grid-cols-6">

          {features.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={index}
                className={`px-5 text-center ${
                  index !== features.length - 1
                    ? "lg:border-r border-gray-200"
                    : ""
                }`}
              >

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">

                  <Icon
                    size={30}
                    className="text-green-700"
                  />

                </div>

                <h3 className="text-lg font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {item.description}
                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;