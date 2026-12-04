import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="relative min-h-[520px] w-full sm:min-h-[560px] lg:min-h-[700px]">
        <Image
          src="/images/about/hero-bg.jpg"
          alt="Farm Background"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d2f17]/95 via-[#1b4d27]/70 to-transparent" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-[520px] max-w-7xl items-center justify-between px-4 sm:min-h-[560px] sm:px-6 lg:min-h-[700px] lg:px-8">
          {/* Left Content */}
          <div className="max-w-xl text-white">
            <span className="inline-flex rounded-full bg-green-600/25 px-5 py-2 text-sm font-semibold text-green-100 backdrop-blur">
              About AgriKart
            </span>

            <h1 className="mt-4 text-xl font-extrabold leading-[1.1] md:text-6xl lg:text-7xl">
              Empowering
              <br />
              Farmers
              <br />
              With Quality
              <br />
              Products
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-200">
              AgriKart is committed to providing farmers with premium-quality
              seeds, fertilizers and pesticides to improve productivity and
              build a better tomorrow.
            </p>

            <Link
              href="/products"
              className="mt-5 inline-flex items-center gap-3 rounded-full bg-green-600 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-green-700"
            >
              Shop Now
              <ArrowRight size={20} />
            </Link>
          </div>

          {/* Right Image */}

<div className="relative hidden h-[720px] w-[640px] self-end lg:block">
  <Image
    src="/images/about/hero-farmer.png"
    alt="Farmer"
    fill
    priority
    className="object-contain object-bottom"
  />
</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;