"use client";

import { Mail } from "lucide-react";
import Container from "../common/Container";

const Newsletter = () => {
  return (
    <section className="py-10">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-gray-200 bg-white px-8 py-6 lg:flex-row">
          {/* Left */}
          <div className="flex items-center gap-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
              <Mail className="h-7 w-7 text-green-700" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Stay Updated with AgriKart
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Get the latest offers, new product updates and farming tips.
              </p>
            </div>
          </div>

          {/* Right */}
          <form className="flex w-full max-w-lg overflow-hidden rounded-lg border border-gray-200">
            <input
              type="email"
              placeholder="Enter your email address"
              className="h-12 flex-1 px-4 text-sm outline-none"
            />

            <button
              type="submit"
              className="bg-green-700 px-8 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              Subscribe
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
};

export default Newsletter;