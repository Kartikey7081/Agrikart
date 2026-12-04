import { productDetails } from "@/data/productDetails";

export const getProductDetails = (id: number) => {
  return productDetails.find((product) => product.id === id);
};