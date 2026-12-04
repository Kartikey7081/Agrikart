import {
  BadgeCheck,
  Headphones,
  ShieldCheck,
  Truck,
} from "lucide-react";

const badges = [
  {
    icon: BadgeCheck,
    title: "100% Genuine Products",
    description: "Original & authentic products",
  },
  {
    icon: Truck,
    title: "Fast & Safe Delivery",
    description: "Quick delivery to your doorstep",
  },
  {
    icon: ShieldCheck,
    title: "Best Prices Guaranteed",
    description: "Get the best market prices",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description: "We're here to help you grow",
  },
];

const TrustBadges = () => {
  return (
    <section className="pb-6">
      <div className="grid grid-cols-1 gap-5 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2 xl:grid-cols-4">
        {badges.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-start gap-4 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:bg-gray-50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <Icon
                  size={24}
                  className="text-green-700"
                />
              </div>

              <div>
                <h3 className="text-[17px] font-semibold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TrustBadges;