import { ProductDetails } from "@/types/productDetails";

export const productDetails: ProductDetails[] = [

  {

    id: 1,

    category: "Seeds",

    subCategory: "Rice Seeds",

    name: "Premium Hybrid Rice Seeds",

    subtitle: "High Yield F1 Hybrid Rice Seeds",

    brand: "AgriMart",
    image: "/images/products/tomato-seeds.png",

  href: "/products/1",

    images: [

      "/Images/product/rice/rice-1.png",

      "/Images/product/rice/rice-2.png",

      "/Images/product/rice/rice-3.png",

      "/Images/product/rice/rice-4.png",

    ],

    price: 699,

    originalPrice: 899,

    rating: 4.8,

    inStock: true,

    shortDescription:
      "Premium hybrid rice seeds with high germination and better crop production.",

    description:
      "Premium Hybrid Rice Seeds are specially developed for Indian farming conditions. They provide excellent germination, strong disease resistance, uniform crop growth and higher productivity.",

    features: [

      "High Yield",

      "Disease Resistant",

      "95% Germination",

      "Premium Quality",

      "Kharif Season"

    ],

    packSizes: [

      "10 g",

      "25 g",

      "50 g",

      "100 g"

    ],

    howToUse: [

      "Prepare fertile soil before sowing.",

      "Sow seeds at recommended spacing.",

      "Water regularly after sowing.",

      "Apply fertilizer as recommended.",

      "Protect crops from pests."

    ],

    specifications: {

      brand: "AgriMart",

      productType: "Hybrid Seed",

      crop: "Rice",

      variety: "Premium F1",

      season: "Kharif",

      germination: "95%",

      maturity: "120 Days",

      purity: "99%",

      weight: "10 g"

    },

    delivery: {

      freeDelivery: true,

      estimatedDays: "2-4 Days",

      cashOnDelivery: true

    },

    reviews: [

      {

        id: 1,

        name: "Rahul Singh",

        rating: 5,

        comment:
          "Excellent seed quality. Very good germination.",

        date: "12 Jul 2026"

      },

      {

        id: 2,

        name: "Amit Patel",

        rating: 4,

        comment:
          "Good product and fast delivery.",

        date: "9 Jul 2026"

      }

    ]

  }

];

export const getProductById = (
  id: number
) => {

  return productDetails.find(
    (product) => product.id === id
  );

};