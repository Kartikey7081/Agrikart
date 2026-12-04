"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import ProductCard from "@/components/cards/ProductCard";
import { Product } from "@/types/product";

interface RelatedProductsProps {
  products: Product[];
}

const RelatedProducts = ({
  products,
}: RelatedProductsProps) => {
  return (
    <section className="mt-20">

      {/* Heading */}

      <div className="mb-10 flex items-center justify-between">

        <div>

          <span className="text-sm font-semibold uppercase tracking-widest text-green-600">
            Related Products
          </span>

          <h2 className="mt-2 text-4xl font-bold text-gray-900">
            You May Also Like
          </h2>

        </div>

      </div>

      {/* Slider */}

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={24}
        loop={products.length > 4}
        breakpoints={{
          320: {
            slidesPerView: 1.2,
          },
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
          1280: {
            slidesPerView: 4,
          },
        }}
      >
        {products.map((product) => (

          <SwiperSlide key={product.id}>

            <ProductCard product={product} />

          </SwiperSlide>

        ))}
      </Swiper>

    </section>
  );
};

export default RelatedProducts;