import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";

const ExpertBanner = () => {
  return (
    <section className="py-12">

      <div className="mx-auto max-w-7xl px-6">

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-700 via-green-600 to-green-500">

          {/* Decorative Circles */}

          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10" />

          <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-white/10" />

          <div className="relative grid items-center gap-10 px-10 py-10 lg:grid-cols-2">

            {/* Left */}

            <div>

              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white">
                🌱 Agriculture Expert Support
              </span>

              <h2 className="mt-6 text-4xl font-bold leading-tight text-white lg:text-5xl">
                Need Help Choosing
                <br />
                The Right Product?
              </h2>

              <p className="mt-5 max-w-xl text-lg leading-8 text-green-100">
                Our agriculture experts are available to help you choose the
                best seeds, fertilizers and pesticides for your crops.
              </p>

              {/* Buttons */}

              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  href="/contact"
                  className="flex items-center gap-3 rounded-xl bg-white px-7 py-3 font-semibold text-green-700 transition hover:scale-105"
                >
                  <Phone size={18} />

                  Call Expert

                </Link>

                <Link
                  href="https://wa.me/919876543210"
                  target="_blank"
                  className="flex items-center gap-3 rounded-xl border border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-green-700"
                >
                  <MessageCircle size={18} />

                  WhatsApp

                </Link>

              </div>

            </div>

          {/* Right */}

<div className="relative flex justify-center items-end h-full overflow-hidden">
  <Image
    src="/images/contact/farmer-contact.png"
    alt="Agriculture Expert"
    width={320}
    height={320}
    className="w-[300px] h-auto object-contain translate-y-6"
  />
</div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ExpertBanner;