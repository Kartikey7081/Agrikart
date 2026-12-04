import Image from "next/image";
import Breadcrumb from "./Breadcrumb";

const Hero = () => {
  return (
    <section className="relative overflow-hidden">

      {/* Background */}

      <div
        className="relative h-[320px] md:h-[360px] lg:h-[380px]"
        style={{
          backgroundImage: "url('/images/contact/hero-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/20" />

        <div className="relative mx-auto flex h-full max-w-7xl items-center px-6">

          {/* Left Content */}

          <div className="z-10 max-w-xl">

            <Breadcrumb />

            <h1 className="mt-5 text-4xl font-extrabold text-white md:text-5xl lg:text-6xl">
              Contact Us
            </h1>

            <p className="mt-5 max-w-lg text-base leading-8 text-gray-200 md:text-lg">
              We are here to help you. Reach out to us for any questions,
              product support or partnership opportunities. Our team is always
              happy to assist you.
            </p>

          </div>

          {/* Farmer */}

          <div className="absolute bottom-0 right-8 hidden lg:block">

            <Image
              src="/images/contact/farmer-contact.png"
              alt="Farmer"
             width={280}
             height={280}
              priority
              className="object-contain"
            />

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;