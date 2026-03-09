import { HttpError } from "@/lib/server/errors";
import { isDatabaseConfigured } from "@/lib/server/env";
import { hashSessionToken } from "@/lib/server/auth/session";
import { getFallbackProductSummaryById } from "@/lib/server/fallback-data";
import { mapProductSummary } from "@/lib/server/dto-mappers/catalog";
import { findSessionByTokenHash } from "@/lib/server/repositories/auth-repository";
import {
  createWishlistItem,
  deleteWishlistItem,
  findWishlistItemsByUserId,
} from "@/lib/server/repositories/wishlist-repository";
import {
  createLocalWishlistItem,
  deleteLocalWishlistItem,
  findLocalSessionByTokenHash,
  findLocalWishlistItemsByUserId,
} from "@/lib/server/local-store";
import type { WishlistResponse } from "@/lib/server/types";

async function requireSessionUserId(sessionToken: string | null) {
  if (!sessionToken) {
    throw new HttpError(401, "Sign in to use the wishlist.");
  }

  const tokenHash = hashSessionToken(sessionToken);

  if (isDatabaseConfigured()) {
    const session = await findSessionByTokenHash(tokenHash);

    if (!session || session.expiresAt <= new Date()) {
      throw new HttpError(401, "Your session has expired. Sign in again.");
    }

    return session.userId;
  }

  const session = await findLocalSessionByTokenHash(tokenHash);

  if (!session || new Date(session.expiresAt) <= new Date()) {
    throw new HttpError(401, "Your session has expired. Sign in again.");
  }

  return session.userId;
}

function mapWishlistResponse(records: Awaited<ReturnType<typeof findWishlistItemsByUserId>>) {
  const items = records.map((entry) => mapProductSummary(entry.product));

  return {
    items,
    productIds: items.map((item) => item.id),
  } satisfies WishlistResponse;
}

function mapLocalWishlistResponse(productIds: string[]) {
  const items = productIds
    .map((productId) => getFallbackProductSummaryById(productId))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return {
    items,
    productIds: items.map((item) => item.id),
  } satisfies WishlistResponse;
}

export async function getWishlist(sessionToken: string | null) {
  const userId = await requireSessionUserId(sessionToken);

  if (isDatabaseConfigured()) {
    const records = await findWishlistItemsByUserId(userId);
    return mapWishlistResponse(records);
  }

  const records = await findLocalWishlistItemsByUserId(userId);
  return mapLocalWishlistResponse(records.map((entry) => entry.productId));
}

export async function getWishlistProductIds(sessionToken: string | null) {
  if (!sessionToken) {
    return [];
  }

  const tokenHash = hashSessionToken(sessionToken);

  if (isDatabaseConfigured()) {
    const session = await findSessionByTokenHash(tokenHash).catch(() => null);

    if (!session || session.expiresAt <= new Date()) {
      return [];
    }

    const records = await findWishlistItemsByUserId(session.userId);
    return records.map((entry) => entry.productId);
  }

  const session = await findLocalSessionByTokenHash(tokenHash).catch(() => null);

  if (!session || new Date(session.expiresAt) <= new Date()) {
    return [];
  }

  const records = await findLocalWishlistItemsByUserId(session.userId);
  return records.map((entry) => entry.productId);
}

export async function addWishlistItem(sessionToken: string | null, productId: string) {
  const userId = await requireSessionUserId(sessionToken);

  if (isDatabaseConfigured()) {
    await createWishlistItem({
      userId,
      productId,
    }).catch((error: { code?: string }) => {
      if (error?.code === "P2002") {
        return null;
      }

      throw error;
    });
  } else {
    await createLocalWishlistItem({
      userId,
      productId,
    });
  }

  return getWishlist(sessionToken);
}

export async function removeWishlistItem(sessionToken: string | null, productId: string) {
  const userId = await requireSessionUserId(sessionToken);

  if (isDatabaseConfigured()) {
    await deleteWishlistItem({
      userId,
      productId,
    });
  } else {
    await deleteLocalWishlistItem({
      userId,
      productId,
    });
  }

  return getWishlist(sessionToken);
}
