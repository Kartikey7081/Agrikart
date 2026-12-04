import {
  Truck,
  ShieldCheck,
  BadgePercent,
  Headphones,
} from "lucide-react";

import { Feature } from "@/types/feature";

export const features: Feature[] = [
  {
    id: 1,
    title: "Fast Delivery",
    description: "Quick delivery across India.",
    icon: Truck,
  },
  {
    id: 2,
    title: "100% Genuine Products",
    description: "Only trusted agricultural brands.",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Best Prices",
    description: "Competitive prices for every farmer.",
    icon: BadgePercent,
  },
  {
    id: 4,
    title: "24×7 Expert Support",
    description: "Agriculture experts always available.",
    icon: Headphones,
  },
];