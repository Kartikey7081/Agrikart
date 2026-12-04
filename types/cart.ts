export interface CartItem {
  id: number;

  name: string;

  slug: string;

  category: string;

  image: string;

  packSize: number;

  price: number;

  originalPrice: number;

  quantity: number;

  stock: number;

  rating: number;

  reviews: number;
}

export interface OrderSummary {
  subtotal: number;

  savings: number;

  shipping: number;

  total: number;
}
