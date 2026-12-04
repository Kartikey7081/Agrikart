import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  ShoppingCart,
  Truck,
  Sprout,
  Wheat,
  Leaf,
  ShieldCheck,
} from "lucide-react";

const categories = [
  {
    title: "Seeds",
    description: "High quality seeds for better crop production.",
    image: "/images/about/seeds.jpg",
    icon: Wheat,
  },
  {
    title: "Fertilizers",
    description: "Improve soil health and plant nutrition.",
    image: "/images/about/fertilizer.jpg",
    icon: Leaf,
  },
  {
    title: "Pesticides",
    description: "Protect crops from insects and diseases.",
    image: "/images/about/pesticide.jpg",
    icon: ShieldCheck,
  },
];

const steps = [
  {
    icon: Search,
    title: "Browse Products",
    description: "Explore quality agricultural products.",
  },
  {
    icon: ShoppingCart,
    title: "Place Order",
    description: "Add to cart & checkout securely.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick delivery to your doorstep.",
  },
  {
    icon: Sprout,
    title: "Grow Better",
    description: "Increase crop quality & yield.",
  },
];

const ProductCategories = () => {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

          <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">

            {/* LEFT */}

            <div className="min-w-0 border-r border-gray-200 bg-green-100 p-4 sm:p-8">

              <h2 className="mb-8 text-center text-2xl font-bold text-black sm:text-3xl">
                Our Categories
              </h2>

              <div className="grid gap-5 md:grid-cols-3">

               {categories.map((item) => {

  const Icon = item.icon;

  return (

    <div
      key={item.title}
      className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >

      {/* Image */}

      <div className="relative">

        <Image
          src={item.image}
          alt={item.title}
          width={400}
          height={250}
          className="h-40 w-full object-cover"
        />

        {/* Floating Icon */}

        <div className="absolute -bottom-7 left-5 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-green-600 shadow-lg">

          <Icon
            size={26}
            className="text-white"
          />

        </div>

      </div>

      {/* Content */}

      <div className="pt-10 p-5">

        <h3 className="text-xl font-bold text-black">
          {item.title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-700">
          {item.description}
        </p>

        <Link
          href="/products"
          className="mt-5 inline-flex items-center gap-2 font-semibold text-green-700 hover:gap-3 transition-all"
        >
          Shop Now

          <ArrowRight size={16} />

        </Link>

      </div>

    </div>

  );

})}

              </div>

            </div>

            {/* RIGHT */}



<div className="min-w-0 p-4 sm:p-8">

  <h2 className="mb-10 text-center text-3xl font-bold text-black">
    How AgriKart Works
  </h2>

  <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">

    {steps.map((step, index) => {

      const Icon = step.icon;

      return (

        <div
          key={step.title}
          className="relative flex min-w-0 flex-col items-center text-center"
        >

          {/* Step Number */}

          <span className="mb-3 text-sm font-bold tracking-widest text-green-700">
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Circle */}

          <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-green-600 bg-white">

            <Icon
              size={34}
              className="text-green-700"
            />

          </div>

          {/* Dotted Line */}

          {index !== steps.length - 1 && (

            <div className="absolute left-[60%] top-[56px] hidden w-[80%] border-t-2 border-dashed border-green-300 lg:block" />

          )}

          {/* Title */}

          <h3 className="mt-6 text-lg font-bold text-black">
            {step.title}
          </h3>

          {/* Description */}

          <p className="mt-2 max-w-[140px] text-sm leading-6 text-gray-700">
            {step.description}
          </p>

        </div>

      );

    })}

  </div>

</div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ProductCategories;