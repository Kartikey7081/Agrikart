import { z } from "zod";

export const addressSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid mobile number"),
  house: z.string().min(2, "House / Flat No. is required"),
  street: z.string().min(5, "Street is required"),
  landmark: z.string().optional(),
  pincode: z.string().length(6, "Enter a valid pincode"),
  city: z.string().min(2),
  state: z.string().min(2),
  type: z.enum(["Home", "Work", "Other"]),
  isDefault: z.boolean(),
});

export type AddressFormData = z.infer<typeof addressSchema>;