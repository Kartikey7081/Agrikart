export interface Product {
  id: number;

  name: string;

  image: string;

  brand: string;

  price: number;

  originalPrice?: number;

  rating: number;

  reviews: number;

  badge?: string;

  href: string;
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

export interface ProductDetails extends Product {
  category: string;
  subtitle: string;
  description: string;

  images: string[];

  features: string[];

  packSizes: string[];

  specifications: ProductSpecification;
}