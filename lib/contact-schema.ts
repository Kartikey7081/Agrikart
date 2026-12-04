import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters"),

  email: z
    .email("Please enter a valid email address"),

  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15),

  subject: z
    .string()
    .min(5, "Subject is required"),

  message: z
    .string()
    .min(20, "Message must be at least 20 characters"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;