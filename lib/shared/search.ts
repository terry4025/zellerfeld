import { z } from "zod";

export const catalogSearchQuerySchema = z.object({
  q: z.string().trim().min(1).max(100),
  limit: z.coerce.number().int().min(1).max(12).default(6),
});
