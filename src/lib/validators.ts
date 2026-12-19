import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name is required").max(80),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters").max(100),
});

export const cartAddSchema = z.object({
  variantSizeId: z.string().min(1),
  quantity: z.number().int().min(1).max(10).default(1),
});

export const cartUpdateSchema = z.object({
  itemId: z.string().min(1),
  quantity: z.number().int().min(0).max(10),
});

export const addressSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  phone: z.string().min(8, "Valid phone number is required"),
  line1: z.string().min(4, "Address line 1 is required"),
  line2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  postalCode: z.string().min(4, "Postal code is required"),
  country: z.string().default("India"),
});

export const checkoutSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  paymentMethod: z.enum(["CARD", "UPI", "COD"]),
  promoCode: z.string().optional(),
  giftNote: z.string().max(240).optional(),
  address: addressSchema,
});

export const reviewSchema = z.object({
  productId: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  title: z.string().min(2).max(100),
  comment: z.string().min(10).max(800),
});

export const contactSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  subject: z.string().min(2).max(120),
  message: z.string().min(10).max(1500),
});

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});
