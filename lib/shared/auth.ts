import { z } from "zod";

export const sessionCookieName = "zellerfeld_session";
export const sessionLifetimeDays = 30;

export const accountDisplayNameSchema = z.string().trim().min(2).max(60);
export const accountEmailSchema = z.string().trim().email().max(320);
export const accountPasswordSchema = z.string().min(8).max(128);

export const signUpSchema = z.object({
  displayName: accountDisplayNameSchema,
  email: accountEmailSchema,
  password: accountPasswordSchema,
});

export const signInSchema = z.object({
  email: accountEmailSchema,
  password: accountPasswordSchema,
});

export const accountProfileUpdateSchema = z.object({
  displayName: accountDisplayNameSchema,
});

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}
