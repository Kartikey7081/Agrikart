"use client";

import Image from "next/image";

interface ThumbnailProps {
  image: string;
  active: boolean;
  onClick: () => void;
}

const Thumbnail = ({
  image,
  active,
  onClick,
}: ThumbnailProps) => {
  return (
    <button
      onClick={onClick}
      className={`
        flex
        h-24
        w-24
        items-center
        justify-center
        overflow-hidden
        rounded-2xl
        border-2
        bg-white
        transition-all
        duration-300
        hover:scale-105
        ${
          active
            ? "border-green-600 shadow-lg"
            : "border-gray-200 hover:border-green-400"
        }
      `}
    >
      <Image
        src={image}
        alt="Thumbnail"
        width={90}
        height={90}
        className="object-contain"
      />
    </button>
  );
};

export default Thumbnail;