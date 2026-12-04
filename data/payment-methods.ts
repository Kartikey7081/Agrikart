import { PaymentMethod } from "@/types/payment";

export const paymentMethods: PaymentMethod[] = [
  {
    id: "upi",
    name: "UPI",
    logo: "/images/payment/upi.png",
    category: "recommended",
  },

  {
    id: "visa",
    name: "Visa",
    logo: "/images/payment/visa.png",
    category: "cards",
  },

  {
    id: "mastercard",
    name: "Mastercard",
    logo: "/images/payment/mastercard.png",
    category: "cards",
  },

  {
    id: "rupay",
    name: "RuPay",
    logo: "/images/payment/rupay.png",
    category: "cards",
  },

  {
    id: "phonepe",
    name: "PhonePe",
    logo: "/images/payment/phonepe.png",
    category: "wallets",
  },

  {
    id: "paytm",
    name: "Paytm",
    logo: "/images/payment/paytm.png",
    category: "wallets",
  },

  {
    id: "amazonpay",
    name: "Amazon Pay",
    logo: "/images/payment/amazon-pay.png",
    category: "wallets",
  },

  {
    id: "bank",
    name: "Net Banking",
    logo: "/images/payment/netbanking.png",
    category: "bank",
  },

  {
    id: "cod",
    name: "Cash On Delivery",
    logo: "/images/payment/cod.png",
    category: "cod",
  },
];