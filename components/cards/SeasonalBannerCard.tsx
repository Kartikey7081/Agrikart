import Image from "next/image";
import Link from "next/link";

import { SeasonalBanner } from "@/types/seasonal";

interface Props {
  banner: SeasonalBanner;
}

const SeasonalBannerCard = ({ banner }: Props) => {
  return (
    <Link href={banner.href} className="group block">
      <Image
        src={banner.image}
        alt={banner.title}
        width={1200}
        height={750}
        priority
        className="h-auto w-full rounded-3xl transition duration-500 group-hover:scale-[1.02]"
      />
    </Link>
  );
};

export default SeasonalBannerCard;