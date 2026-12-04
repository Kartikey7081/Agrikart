import {
  popularSeeds,
  featuredFertilizers,
  bestSellingPesticides,
} from "./products";

export const allProducts = [
  ...popularSeeds,
  ...featuredFertilizers,
  ...bestSellingPesticides,
];