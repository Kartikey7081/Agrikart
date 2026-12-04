import Image from "next/image";
import Link from "next/link";
import { Banner } from "@/types/banner";

interface BannerCardProps {
  banner: Banner;
}

const BannerCard = ({ banner }: BannerCardProps) => {
  return (
    <Link
      href={banner.href}
      className="group block overflow-hidden rounded-3xl"
    >
      <div className="relative aspect-[16/9] w-full">
        <Image
          src={banner.image}
          alt={`Banner ${banner.id}`}
          fill
          priority
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width:1024px)100vw,50vw"
        />
      </div>
    </Link>
  );
};

export default BannerCard;