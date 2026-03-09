import { NextResponse } from "next/server";

import { readSessionTokenFromCookies } from "@/lib/server/auth/session";
import { toErrorResponse } from "@/lib/server/errors";
import { getCurrentAccountUser } from "@/lib/server/services/auth-service";
import { getWishlistProductIds } from "@/lib/server/services/wishlist-service";
import type { StorefrontBootstrapResponse } from "@/lib/server/types";

export async function GET() {
  try {
    const sessionToken = await readSessionTokenFromCookies().catch(() => null);
    const [user, wishlistProductIds] = await Promise.all([
      getCurrentAccountUser(sessionToken).catch(() => null),
      getWishlistProductIds(sessionToken).catch(() => []),
    ]);

    const payload: StorefrontBootstrapResponse = {
      user,
      wishlistProductIds,
    };

    return NextResponse.json(payload);
  } catch (error) {
    return toErrorResponse(error);
  }
}
