import { z } from "zod";

export const wishlistToggleSchema = z.object({
  productId: z.string().trim().min(1),
});
