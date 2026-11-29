import { z } from "zod";
import { GENDERS, INTENTS, ORIENTATIONS } from "./types";

export const emailSchema = z.string().email().max(254);
export const passwordSchema = z
  .string()
  .min(10, "Use at least 10 characters")
  .max(200);

export const signupSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  displayName: z.string().trim().min(2).max(40),
  birthdate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((value) => {
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return false;
      const now = new Date();
      let age = now.getFullYear() - date.getFullYear();
      const monthDiff = now.getMonth() - date.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < date.getDate())) age -= 1;
      return age >= 18 && age <= 100;
    }, "You must be 18 or older"),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(200),
});

export const promptSchema = z.object({
  prompt: z.string().trim().min(1).max(120),
  answer: z.string().trim().min(1).max(300),
});

export const profileSchema = z.object({
  displayName: z.string().trim().min(2).max(40),
  gender: z.enum(GENDERS),
  orientation: z.enum(ORIENTATIONS),
  pronouns: z.string().trim().max(30),
  bio: z.string().trim().max(500),
  intent: z.enum(INTENTS),
  background: z.string().trim().max(40).nullable().optional(),
  openToInterracial: z.boolean(),
  interests: z.array(z.string().trim().min(1).max(40)).max(10),
  prompts: z.array(promptSchema).max(3),
});

export const preferencesSchema = z.object({
  ageMin: z.number().int().min(18).max(99),
  ageMax: z.number().int().min(18).max(99),
  distanceKm: z.number().int().min(1).max(500),
  intent: z.union([z.enum(INTENTS), z.literal("any")]),
  verifiedOnly: z.boolean(),
  openToInterracialOnly: z.boolean(),
  backgrounds: z.array(z.string().trim().min(1).max(40)).max(20),
});

export const messageSchema = z.object({
  body: z.string().trim().min(1).max(2000),
});

export const reportSchema = z.object({
  subjectId: z.string().uuid(),
  category: z.enum([
    "harassment",
    "hate",
    "sexual-content",
    "scam",
    "impersonation",
    "minor-safety",
    "other",
  ]),
  evidence: z.string().trim().max(1000).optional(),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type PreferencesInput = z.infer<typeof preferencesSchema>;
export type MessageInput = z.infer<typeof messageSchema>;
export type ReportInput = z.infer<typeof reportSchema>;