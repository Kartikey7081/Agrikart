export interface ProductReview {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ProductSpecification {
  brand: string;
  productType: string;
  crop: string;
  variety: string;
  season: string;
  germination: string;
  maturity: string;
  purity: string;
  weight: string;
}

export interface ProductDelivery {
  freeDelivery: boolean;
  estimatedDays: string;
  cashOnDelivery: boolean;
}

export interface ProductDetails {
  id: number;

  category: string;

  subCategory: string;

  name: string;

  subtitle: string;

  brand: string;

  // Added for Cart
  image: string;

  href: string;

  images: string[];

  price: number;

  originalPrice: number;

  rating: number;

  inStock: boolean;

  shortDescription: string;

  description: string;

  features: string[];

  packSizes: string[];

  howToUse: string[];

  specifications: ProductSpecification;

  delivery: ProductDelivery;

  reviews: ProductReview[];
}