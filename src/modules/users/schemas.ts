import { z } from "zod";
const socialSchema = z.object({
  twitter: z.string().optional(),
  facebook: z.string().optional(),
  linkedin: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.email("Invalid email address"),
  fullName: z.string("Full name is required"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
  bio: z.string().optional(),
  social: socialSchema.optional(),
});

export const registerSchema = z.object({
  email: z.email("Invalid email address"),
  fullName: z.string("Full name is required"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});
