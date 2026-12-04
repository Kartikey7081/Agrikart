import Image from "next/image";
import Link from "next/link";

import { Brand } from "@/types/brand";

interface Props {
  brand: Brand;
}

const BrandCard = ({ brand }: Props) => {
  return (
    <Link
      href={brand.href}
      className="group flex h-36 items-center justify-center rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-green-600 hover:shadow-lg"
    >
      <Image
        src={brand.logo}
        alt={brand.name}
        width={180}
        height={80}
        className="max-h-16 w-auto object-contain transition duration-300 group-hover:scale-110"
      />
    </Link>
  );
};

export default BrandCard;