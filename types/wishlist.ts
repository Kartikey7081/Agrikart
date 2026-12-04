export interface WishlistItem {
  id: number;

  slug: string;

  name: string;

  brand: string;

  image: string;

  price: number;

  originalPrice?: number;

  rating: number;

  reviews: number;

  inStock: boolean;

  badge?: string;

  href: string;
}