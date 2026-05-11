import { z } from "zod";

export const registerSchema = z
  .object({

    email: z
      .string()
      .email("Invalid email address"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters"),

    confirm: z
      .string(),

    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(100, "Username must not exceed 100 characters"),

    phone: z
      .string()
      .regex(
        /^\+?[1-9]\d{1,14}$/,
        "Invalid phone number"
      ),

  })
  .refine(
    (data) => data.password === data.confirm,
    {
      message: "Passwords do not match",
      path: ["confirm"],
    }
  );