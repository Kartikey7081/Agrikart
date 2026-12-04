"use client";

import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
    >
      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-white shadow-sm">
        <Image
          src="/Images/Logo/logo.png"
          alt="AgriKart"
          width={40}
          height={40}
          priority
          className="object-contain"
        />
      </div>

      <div className="hidden sm:block">
        <h1 className="text-3xl font-bold leading-none text-green-700">
          AgriKart
        </h1>

        <p className="mt-1 text-xs font-medium text-gray-600">
          Trusted Agriculture Marketplace
        </p>
      </div>
    </Link>
  );
};

export default Logo;