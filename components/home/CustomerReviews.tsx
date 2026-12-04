"use client";

import "swiper/css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import Container from "../common/Container";
import ReviewCard from "../cards/ReviewCard";

import { reviews } from "@/data/reviews";

const CustomerReviews = () => {
  return (
    <section className="bg-[#f8faf7] py-14 lg:py-16">
      <Container>
        {/* Heading */}

        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-green-700">
            Customer Reviews
          </p>

<h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">   
             What Farmers Say
          </h2>

          <p className="mt-3 text-gray-500">
            Trusted by thousands of farmers across India.
          </p>
        </div>

        {/* Slider */}

        <div className="px-1 py-3 md:px-0">
          <Swiper
            className="!overflow-visible"
            modules={[Autoplay]}
            loop={true}
            grabCursor={true}
            centeredSlides={false}
            spaceBetween={24}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
           breakpoints={{
  0: {
    slidesPerView: 1,
    spaceBetween: 16,
  },
  480: {
    slidesPerView: 1.15,
    spaceBetween: 18,
  },
  640: {
    slidesPerView: 1.5,
    spaceBetween: 20,
  },
  768: {
    slidesPerView: 2,
    spaceBetween: 20,
  },
  1024: {
    slidesPerView: 3,
    spaceBetween: 24,
  },
  1440: {
    slidesPerView: 3.2,
    spaceBetween: 24,
  },
}}
          >
            {reviews.map((review) => (
              <SwiperSlide
                key={review.id}
                className="pb-3"
              >
                <ReviewCard review={review} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
};

export default CustomerReviews;