import { Order } from "@/types/orders";

export const orders: Order[] = [
  {
    id: "1",
    orderNumber: "AGK24568971",
    status: "Delivered",
    orderDate: "28 July 2026",
    totalAmount: 2450,
    paymentMethod: "Online",

    deliveryAddress: {
      fullName: "Kartikeya Mishra",
      phone: "9876543210",
      addressLine1: "221B Baker Street",
      city: "Kanpur",
      state: "Uttar Pradesh",
      pincode: "208001",
    },

    products: [
      {
        id: "1",
        name: "Hybrid Rice Seeds",
        image: "/images/products/rice-seeds.png",
        quantity: 2,
        price: 550,
      },
      {
        id: "2",
        name: "Organic Fertilizer",
        image: "/images/products/fertilizer-1.png",
        quantity: 1,
        price: 950,
      },
      {
        id: "3",
        name: "Pesticide",
        image: "/images/products/pesticide-1.png",
        quantity: 1,
        price: 400,
      },
    ],
  },

  {
    id: "2",
    orderNumber: "AGK24568972",
    status: "Processing",
    orderDate: "30 July 2026",
    totalAmount: 1380,
    paymentMethod: "Cash on Delivery",

    deliveryAddress: {
      fullName: "Kartikeya Mishra",
      phone: "9876543210",
      addressLine1: "221B Baker Street",
      city: "Kanpur",
      state: "Uttar Pradesh",
      pincode: "208001",
    },

    products: [
      {
        id: "4",
        name: "Wheat Seeds",
        image: "/images/products/wheat-seeds.png",
        quantity: 2,
        price: 690,
      },
    ],
  },
];