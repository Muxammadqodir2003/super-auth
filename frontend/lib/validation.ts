import * as z from "zod";

export const registerSchema = z.object({
  email: z.email(),
  firstName: z.string().min(3, "Name must be at least 3 characters long").max(50, "Name must be less than 50 characters long"),
  lastName: z.string().optional(),
  bio: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "Password is required"),
});

export const forgotPasswordSchema = z.object({
  email: z.email(),
});

export const verifySchema = z.object({
  otp: z
    .string()
    .length(6, "OTP must be 6 digits")
    .regex(/^\d{6}$/, "OTP must contain only digits"),
});
