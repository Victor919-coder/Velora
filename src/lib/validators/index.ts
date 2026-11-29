import { z } from "zod";

export const signupSchema = z
  .object({
    email: z.string().email("Enter a valid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(72, "Password must be at most 72 characters"),
    displayName: z
      .string()
      .trim()
      .min(2, "Display name must be at least 2 characters")
      .max(40, "Display name must be at most 40 characters"),
  })
  .strict();

export const loginSchema = z
  .object({
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(1, "Password is required"),
  })
  .strict();

export const ageVerificationSchema = z
  .object({
    birthDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date")
      .refine((value) => {
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return false;
        const now = new Date();
        let age = now.getFullYear() - date.getFullYear();
        const m = now.getMonth() - date.getMonth();
        if (m < 0 || (m === 0 && now.getDate() < date.getDate())) age -= 1;
        return age >= 18 && age <= 120;
      }, "You must be at least 18 to use Velora"),
  })
  .strict();

export const profileSchema = z
  .object({
    bio: z.string().trim().max(500, "Bio must be at most 500 characters").optional(),
    city: z.string().trim().max(80).optional(),
    gender: z.enum(["woman", "man", "nonbinary", "self_describe"]).optional(),
    interestedIn: z.enum(["women", "men", "everyone"]).optional(),
    minAge: z.coerce.number().int().min(18).max(99).optional(),
    maxAge: z.coerce.number().int().min(18).max(99).optional(),
    interests: z.array(z.string().trim().min(1).max(40)).max(10).optional(),
  })
  .strict()
  .refine(
    (v) => v.minAge === undefined || v.maxAge === undefined || v.minAge <= v.maxAge,
    { message: "Minimum age cannot exceed maximum age", path: ["maxAge"] },
  );

export const swipeSchema = z
  .object({
    targetId: z.string().uuid("Invalid target"),
    direction: z.enum(["like", "pass", "superlike"]),
  })
  .strict();

export const messageSchema = z
  .object({
    content: z.string().trim().min(1, "Message cannot be empty").max(2000),
  })
  .strict();

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type SwipeInput = z.infer<typeof swipeSchema>;