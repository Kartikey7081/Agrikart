"use client";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import Container from "../common/Container";
import BannerCard from "../cards/BannerCard";

import { banners } from "@/data/banners";

const HeroSlider = () => {
  // Convert banners into groups of 2
  const bannerSlides = [];

  for (let i = 0; i < banners.length; i += 2) {
    bannerSlides.push(banners.slice(i, i + 2));
  }

  return (
    <section className="bg-[#f8faf7] py-6">
      <Container>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          loop
        >
          {bannerSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {slide.map((banner) => (
                  <BannerCard
                    key={banner.id}
                    banner={banner}
                  />
                ))}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
};

export default HeroSlider;