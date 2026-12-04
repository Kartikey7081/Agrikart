"use client";

import Link from "next/link";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import Container from "../common/Container";
import ProductCard from "../cards/ProductCard";

import { bestSellingPesticides } from "@/data/products";

const BestSellingPesticides = () => {
  return (
    <section className="border-t bg-[#f8faf7] py-16 md:py-20">
      <Container>

        {/* Section Header */}

        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-center md:justify-between">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-green-700">
              Crop Protection
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              Best Selling Pesticides
            </h2>

            <p className="mt-2 text-gray-500">
              Premium pesticides for healthy and protected crops.
            </p>

          </div>

         

        </div>

        {/* Product Slider */}

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          loop={bestSellingPesticides.length > 4}
          grabCursor
          navigation
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1.15,
              spaceBetween: 16,
            },
            480: {
              slidesPerView: 1.4,
              spaceBetween: 18,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2.2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 28,
            },
          }}
        >
          {bestSellingPesticides.map((product) => (
            <SwiperSlide
              key={product.id}
              className="h-auto pb-2 "
            >
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* View All */}

        <div className="mt-10 flex justify-center">
          <Link
            href="/seeds"
            className="rounded-xl border border-green-700 px-8 py-3 font-semibold text-green-700 transition-all duration-300 hover:bg-green-700 hover:text-white"
          >
            View All Products →
          </Link>
        </div>

      </Container>
    </section>
  );
};

export default BestSellingPesticides;