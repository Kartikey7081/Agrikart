import { Category } from "@/types/navbarCategory";

export const categories: Category[] = [
  {
    id: 1,
    name: "Seeds",
    href: "/products/seeds",
    children: [
      {
        name: "Rice Seeds",
        href: "/products/seeds/rice",
      },
      {
        name: "Wheat Seeds",
        href: "/products/seeds/wheat",
      },
      {
        name: "Maize Seeds",
        href: "/products/seeds/maize",
      },
      {
        name: "Vegetable Seeds",
        href: "/products/seeds/vegetable",
      },
    ],
  },

  {
    id: 2,
    name: "Fertilizers",
    href: "/products/fertilizers",
    children: [
      {
        name: "Organic",
        href: "/products/fertilizers/organic",
      },
      {
        name: "NPK",
        href: "/products/fertilizers/npk",
      },
      {
        name: "Potash",
        href: "/products/fertilizers/potash",
      },
    ],
  },

  {
    id: 3,
    name: "Pesticides",
    href: "/products/pesticides",
    children: [
      {
        name: "Insecticides",
        href: "/products/pesticides/insecticides",
      },
      {
        name: "Fungicides",
        href: "/products/pesticides/fungicides",
      },
      {
        name: "Herbicides",
        href: "/products/pesticides/herbicides",
      },
    ],
  },

  {
    id: 4,
    name: "Organic Farming",
    href: "/products/organic",
  },

  {
    id: 5,
    name: "Plant Growth",
    href: "/products/growth",
  },

  {
    id: 6,
    name: "Offers",
    href: "/offers",
  },
];