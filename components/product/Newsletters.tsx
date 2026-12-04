"use client";

import { Mail } from "lucide-react";

import Container from "../common/Container";

const Newsletter = () => {
  return (
    <section className="py-12">
      <Container>
        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-8
            rounded-2xl
            border
            border-[#e5e7eb]
            bg-white
            px-8
            py-7
            shadow-[0_2px_10px_rgba(0,0,0,0.04)]
            lg:flex-row
          "
        >
          {/* Left */}

          <div className="flex items-center gap-5">
            <div
              className="
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-full
                border
                border-green-200
                bg-[#edf9ef]
              "
            >
              <Mail
                className="text-green-700"
                size={30}
                strokeWidth={2}
              />
            </div>

            <div>
              <h2 className="text-[34px] font-bold leading-none text-[#1F2937]">
                Stay Updated with AgriKart
              </h2>

              <p className="mt-3 text-[15px] text-[#6B7280]">
                Get the latest offers, new product updates and farming tips.
              </p>
            </div>
          </div>

          {/* Right */}

          <form className="flex w-full max-w-[520px] overflow-hidden rounded-xl border border-gray-300">
            <input
              type="email"
              placeholder="Enter your email address"
              className="
                h-[56px]
                flex-1
                bg-white
                px-5
                text-[15px]
                outline-none
                placeholder:text-gray-400
              "
            />

            <button
              type="submit"
              className="
                flex
                h-[56px]
                items-center
                justify-center
                bg-green-700
                px-9
                text-[15px]
                font-semibold
                text-white
                transition
                duration-300
                hover:bg-green-800
              "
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