export type OrderStatus =
  | "Processing"
  | "Confirmed"
  | "Shipped"
  | "Delivered"
  | "Cancelled"
  | "Returned";

export interface OrderProduct {
  id: string;
  name: string;
  image: string;
  quantity: number;
  price: number;
}

export interface DeliveryAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  orderDate: string;
  totalAmount: number;
  paymentMethod: string;
  products: OrderProduct[];
  deliveryAddress: DeliveryAddress;
}