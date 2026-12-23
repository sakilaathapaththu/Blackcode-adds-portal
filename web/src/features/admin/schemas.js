import { z } from "zod";

const required = (message) => z.string().trim().min(1, message);

/**
 * Add / edit account form. `user` is the account being edited, or {} for a new one.
 * An unchanged phone is accepted as it is (Google accounts have a placeholder).
 */
export const accountSchema = (user) =>
  z.object({
    name: required("Full name is required"),
    username: required("Username is required"),
    email: z
      .string()
      .trim()
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Enter a valid email"),
    phone: z
      .string()
      .trim()
      .refine(
        (value) => value === user.phone || /^\+?\d{9,15}$/.test(value),
        "Enter a valid phone number",
      ),
    role: z.string(),
    password: z
      .string()
      .refine(
        (value) => (user._id && !value) || value.length >= 6,
        "Password must be at least 6 characters",
      ),
  });
