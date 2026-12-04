import { SeasonalBanner, SeasonalProduct } from "@/types/seasonal";

export const seasonalBanner: SeasonalBanner = {
  title: "Monsoon Farming Sale",
  subtitle: "Up to 40% OFF on Seasonal Seeds",
  image: "/images/seasonal/banner.png",
  href: "/seasonal",
};

export const seasonalProducts: SeasonalProduct[] = [
  {
    id: 1,
    name: "Premium Rice Seeds",
    image: "/images/seasonal/rice.png",
    price: 699,
    href: "/products/rice",
  },
  {
    id: 2,
    name: "Cotton Hybrid Seeds",
    image: "/images/seasonal/cotton.png",
    price: 849,
    href: "/products/cotton",
  },
  {
    id: 3,
    name: "Groundnut Seeds",
    image: "/images/seasonal/groundnut.png",
    price: 599,
    href: "/products/groundnut",
  },
  {
    id: 4,
    name: "Vegetable Seed Kit",
    image: "/images/seasonal/vegetables.png",
    price: 499,
    href: "/products/vegetables",
  },
];