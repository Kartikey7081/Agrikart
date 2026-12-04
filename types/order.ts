export interface OrderItem {
  id: number;
  name: string;
  image: string;
  packSize: string;
  quantity: number;
  price: number;
}

export interface OrderSummary {
  subtotal: number;
  shipping: number;
  platformFee: number;
  gst: number;
  savings: number;
  grandTotal: number;
}

export interface DeliveryAddress {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  id: string;
  createdAt: string;

  paymentMethod: string;
  paymentStatus: "Paid" | "Pending";

  items: OrderItem[];

  address: DeliveryAddress;

  summary: OrderSummary;
}