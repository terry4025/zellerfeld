import { getDb } from "@/lib/server/db";
import { productInclude } from "@/lib/server/repositories/catalog-repository";

export async function findWishlistItemsByUserId(userId: string) {
  return getDb().wishlistItem.findMany({
    where: {
      userId,
      product: {
        isPublished: true,
      },
    },
    include: {
      product: {
        include: productInclude,
      },
    },
    orderBy: [
      { createdAt: "desc" },
      { product: { sortOrder: "asc" } },
      { product: { name: "asc" } },
    ],
  });
}

export async function createWishlistItem(input: { userId: string; productId: string }) {
  return getDb().wishlistItem.create({
    data: input,
  });
}

export async function deleteWishlistItem(input: { userId: string; productId: string }) {
  return getDb().wishlistItem.deleteMany({
    where: input,
  });
}
