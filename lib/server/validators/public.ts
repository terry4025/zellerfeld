import { z } from "zod";

export const productListQuerySchema = z.object({
  collection: z.string().trim().min(1).optional(),
  category: z.string().trim().min(1).optional(),
  creator: z.string().trim().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(50).default(12),
  cursor: z.string().trim().min(1).optional(),
});

export const slugParamSchema = z.object({
  slug: z.string().trim().min(1),
});

export const newsletterSubscriptionSchema = z.object({
  email: z.string().trim().email().max(320),
});
