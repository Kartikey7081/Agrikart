import {
  Truck,
  ShieldCheck,
  CreditCard,
  Headphones,
  RefreshCcw,
} from "lucide-react";

import { Trust } from "@/types/trust";

export const trustItems: Trust[] = [
  {
    id: 1,
    title: "Fast Delivery",
    description: "Across India",
    icon: Truck,
  },
  {
    id: 2,
    title: "100% Genuine",
    description: "Certified Products",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Secure Payment",
    description: "100% Safe Checkout",
    icon: CreditCard,
  },
  {
    id: 4,
    title: "Expert Support",
    description: "Agriculture Specialists",
    icon: Headphones,
  },
  {
    id: 5,
    title: "Easy Returns",
    description: "Simple Return Policy",
    icon: RefreshCcw,
  },
];