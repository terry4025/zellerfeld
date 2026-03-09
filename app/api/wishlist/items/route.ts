import { NextResponse } from "next/server";

import { readSessionTokenFromCookies } from "@/lib/server/auth/session";
import { toErrorResponse } from "@/lib/server/errors";
import { readJsonBody } from "@/lib/server/http";
import { addWishlistItem, removeWishlistItem } from "@/lib/server/services/wishlist-service";
import { wishlistToggleSchema } from "@/lib/server/validators/wishlist";

export async function POST(request: Request) {
  try {
    const sessionToken = await readSessionTokenFromCookies();
    const body = wishlistToggleSchema.parse(await readJsonBody(request));
    const wishlist = await addWishlistItem(sessionToken, body.productId);
    return NextResponse.json(wishlist, { status: 201 });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const sessionToken = await readSessionTokenFromCookies();
    const body = wishlistToggleSchema.parse(await readJsonBody(request));
    const wishlist = await removeWishlistItem(sessionToken, body.productId);
    return NextResponse.json(wishlist);
  } catch (error) {
    return toErrorResponse(error);
  }
}
