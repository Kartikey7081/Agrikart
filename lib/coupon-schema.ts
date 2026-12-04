import { z } from "zod";

export const couponSchema = z.object({
  coupon: z
    .string()
    .min(3, "Coupon code is required"),
});

export type CouponFormValues =
  z.infer<typeof couponSchema>;