import Image from "next/image";
import { Eye, Target } from "lucide-react";

const AboutCompany = () => {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-8 lg:grid-cols-12">

          {/* LEFT CONTENT */}

          <div className="lg:col-span-4">

            <p className="text-sm font-bold  tracking-[3px] text-green-700">
              About AgriKart
            </p>

            <h2 className="mt-3 text-4xl font-extrabold leading-tight text-gray-900">
              Growing Together,
              <br />
              Growing Better
            </h2>

            <p className="mt-3 text-sm leading-9 text-gray-600">
              AgriKart is an online agricultural marketplace built for Indian
              farmers. We provide premium quality seeds, fertilizers,
              pesticides and farming essentials from trusted brands at the
              best prices.

              <br />


              Our goal is to make modern farming simple, affordable and
              accessible for every farmer across India.
            </p>

          </div>

          {/* CENTER IMAGE */}

         <div className="flex items-center justify-center lg:col-span-3">

  <div className="relative aspect-square w-full max-w-[380px]">

    <Image
      src="/images/about/farming-line-art.png"
      alt="Farm Illustration"
      fill
      className="object-contain"
    />

  </div>

</div>

          {/* RIGHT */}

          <div className="space-y-5 lg:col-span-5">

            {/* Mission */}

            <div className="rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 to-white p-7 shadow-sm">

              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-green-600">

                <Target
                  size={22}
                  className="text-white"
                />

              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Our Mission
              </h3>

              <p className="mt-3 text-sm leading-8 text-gray-600">
                To empower farmers through premium agricultural products,
                expert guidance and reliable services that improve crop
                productivity and increase income.
              </p>

            </div>

            {/* Vision */}

            <div className="rounded-xl border border-yellow-100 bg-gradient-to-br from-yellow-50 to-white p-7 shadow-sm">

              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-green-600">

                <Eye
                  size={32}
                  className="text-white"
                />

              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Our Vision
              </h3>

              <p className="mt-3 text-sm leading-8 text-gray-600">
                To become Indias most trusted agriculture marketplace by
                making modern farming simple, affordable and accessible for
                every farmer.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutCompany;