import { z } from "zod";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const required = (message) => z.string().trim().min(1, message);

const passwordsMatch = [
  (values) => values.password === values.confirmPassword,
  { path: ["confirmPassword"], message: "Passwords do not match" },
];

export const loginSchema = z.object({
  identifier: required("Enter your username or phone"),
  password: z.string().min(1, "Enter your password"),
});

export const registerSchema = z
  .object({
    name: required("Full name is required"),
    username: required("Username is required"),
    email: z.string().trim().regex(EMAIL_PATTERN, "Enter a valid email (e.g., name@example.com)"),
    phone: z.string().regex(/^\d{10}$/, "Phone number must be exactly 10 digits"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine(...passwordsMatch);

export const requestOtpSchema = z.object({ email: required("Email is required") });

export const resetPasswordSchema = z
  .object({
    otp: required("OTP is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine(...passwordsMatch);
