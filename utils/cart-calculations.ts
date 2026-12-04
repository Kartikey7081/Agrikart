import { CartItem } from "@/store/cart-store";

export const SHIPPING_CHARGE = 49;
export const FREE_SHIPPING_MIN = 999;
export const PLATFORM_FEE = 5;
export const GST_RATE = 0.05;

export const getCartSummary = (
  items: CartItem[],
  discount = 0
) => {
  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = items.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const originalTotal = items.reduce(
    (total, item) =>
      total +
      (item.originalPrice ?? item.price) *
        item.quantity,
    0
  );

  const savings = originalTotal - subtotal;

  const shipping =
    subtotal === 0
      ? 0
      : subtotal >= FREE_SHIPPING_MIN
      ? 0
      : SHIPPING_CHARGE;

  const gst = Math.round(subtotal * GST_RATE);

  const grandTotal =
    subtotal +
    shipping +
    PLATFORM_FEE +
    gst -
    discount;

  return {
    totalItems,
    subtotal,
    originalTotal,
    savings,
    shipping,
    platformFee: PLATFORM_FEE,
    gst,
    discount,
    grandTotal,
    freeShipping:
      subtotal >= FREE_SHIPPING_MIN,
  };
};