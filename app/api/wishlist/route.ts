import { NextResponse } from "next/server";

import { readSessionTokenFromCookies } from "@/lib/server/auth/session";
import { toErrorResponse } from "@/lib/server/errors";
import { getWishlist } from "@/lib/server/services/wishlist-service";

export async function GET() {
  try {
    const sessionToken = await readSessionTokenFromCookies();
    const wishlist = await getWishlist(sessionToken);
    return NextResponse.json(wishlist);
  } catch (error) {
    return toErrorResponse(error);
  }
}
