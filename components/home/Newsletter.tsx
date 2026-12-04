"use client";

import { Mail, CheckCircle } from "lucide-react";

import Container from "../common/Container";

import { newsletter } from "@/data/newsletter";

const Newsletter = () => {
  return (
    <section className="bg-[#f8faf7] py-16 lg:py-20">
      <Container>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 p-8 text-white shadow-2xl md:p-12 lg:p-16">

          <div className="grid items-center gap-10 lg:grid-cols-2">

            {/* Left */}

            <div>

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">

                <Mail size={34} />

              </div>

              <h2 className="text-3xl font-bold md:text-4xl">
                {newsletter.title}
              </h2>

              <p className="mt-4 max-w-xl text-green-100">
                {newsletter.subtitle}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                {newsletter.features.map((item, index) => (

                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle
                      size={20}
                      className="text-green-200"
                    />

                    <span>{item}</span>

                  </div>

                ))}

              </div>

            </div>

            {/* Right */}

            <div className="rounded-3xl bg-white p-6 shadow-xl md:p-8">

              <h3 className="text-2xl font-bold text-gray-900">
                Join Our Community
              </h3>

              <p className="mt-2 text-gray-500">
                Get valuable farming knowledge and exclusive offers.
              </p>

              <form className="mt-8 space-y-4">

                <input
                  type="email"
                  placeholder={newsletter.placeholder}
                  className="w-full rounded-xl border border-gray-300 px-5 py-4 text-gray-900 outline-none transition focus:border-green-600"
                />

                <button
                  className="w-full rounded-xl bg-green-700 py-4 font-semibold text-white transition hover:bg-green-800"
                >
                  {newsletter.buttonText}
                </button>

              </form>

              <p className="mt-4 text-center text-sm text-gray-400">
                We respect your privacy. No spam, ever.
              </p>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
};

export default Newsletter;