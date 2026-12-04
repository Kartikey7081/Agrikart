"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Share2 } from "lucide-react";

import Thumbnail from "./Thumbnail";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

const ProductGallery = ({
  images,
  productName,
}: ProductGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="grid gap-6 lg:grid-cols-[100px_1fr]">

      {/* Thumbnails */}

      <div className="order-2 flex gap-4 overflow-x-auto lg:order-1 lg:flex-col">

        {images.map((image, index) => (
          <Thumbnail
            key={index}
            image={image}
            active={selectedImage === image}
            onClick={() => setSelectedImage(image)}
          />
        ))}

      </div>

      {/* Main Image */}

      <div
        className="
          relative
          order-1
          flex
          h-[420px]
          w-full
          items-center
          justify-center
          overflow-hidden
          rounded-3xl
          border
          border-gray-200
          bg-white
          shadow-sm
          transition
          lg:order-2
          lg:h-[650px]
        "
      >

        {/* Discount */}

        <span
          className="
            absolute
            left-6
            top-6
            z-20
            rounded-full
            bg-red-600
            px-4
            py-2
            text-sm
            font-semibold
            text-white
          "
        >
          13% OFF
        </span>

        {/* Wishlist */}

        <button
          className="
            absolute
            right-6
            top-6
            z-20
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-white
            shadow-lg
            transition-all
            duration-300
            hover:scale-110
            hover:bg-red-50
            hover:text-red-500
          "
        >
          <Heart size={20} />
        </button>

        {/* Share */}

        <button
          className="
            absolute
            right-6
            top-22
            z-20
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-white
            shadow-lg
            transition-all
            duration-300
            hover:scale-110
            hover:bg-green-50
            hover:text-green-700
          "
        >
          <Share2 size={20} />
        </button>

        {/* Product Image */}

        <Image
          key={selectedImage}
          src={selectedImage}
          alt={productName}
          width={650}
          height={650}
          priority
          className="
            h-[80%]
            w-[80%]
            cursor-zoom-in
            object-contain
            transition-all
            duration-500
            hover:scale-110
          "
        />

      </div>

    </div>
  );
};

export default ProductGallery;