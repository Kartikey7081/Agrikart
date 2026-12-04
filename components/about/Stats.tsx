import {
  Users,
  Package,
  MapPin,
  Star,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "5,000+",
    label: "Happy Farmers",
  },
  {
    icon: Package,
    value: "200+",
    label: "Quality Products",
  },
  {
    icon: MapPin,
    value: "100+",
    label: "Villages Served",
  },
  {
    icon: Star,
    value: "4.8/5",
    label: "Customer Rating",
  },
];

const Stats = () => {
  return (
    <section className="py-10 bg-white">

      <div className="mx-auto max-w-7xl px-6">

        <div
          className="relative overflow-hidden rounded-2xl"
          style={{
            backgroundImage: "url('/images/about/stats-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >

          {/* Dark Overlay */}

          <div className="absolute inset-0 bg-green-900/75" />

          <div className="relative grid grid-cols-2 md:grid-cols-4">

            {stats.map((item, index) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.label}
                  className={`flex flex-col items-center py-7 text-center ${
                    index !== stats.length - 1
                      ? "md:border-r border-white/20"
                      : ""
                  }`}
                >

                 <div className="flex items-center justify-center gap-3">

  <Icon
    size={34}
    className="text-white"
  />

  <h3 className="text-4xl xl:text-5xl font-bold text-white">
    {item.value}
  </h3>

</div>

<p className="mt-3 text-lg font-medium text-green-100">
  {item.label}
</p>

                </div>

              );

            })}

          </div>

        </div>

      </div>

    </section>
  );
};

export default Stats;