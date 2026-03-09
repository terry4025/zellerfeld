import { Prisma } from "@prisma/client";

import { getDb } from "@/lib/server/db";
import { mapCategorySummary, mapCreatorSummary, mapProductSummary } from "@/lib/server/dto-mappers/catalog";
import type { CatalogSearchResponse } from "@/lib/server/types";

const productInclude = Prisma.validator<Prisma.ProductInclude>()({
  creator: true,
  categories: {
    include: {
      category: true,
    },
  },
});

const creatorInclude = Prisma.validator<Prisma.CreatorInclude>()({
  products: {
    where: {
      isPublished: true,
    },
    include: productInclude,
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    take: 4,
  },
});

export async function queryCatalogSearch(
  query: string,
  limit: number,
): Promise<Omit<CatalogSearchResponse, "query" | "total">> {
  const db = getDb();

  const [products, creators, categories] = await Promise.all([
    db.product.findMany({
      where: {
        isPublished: true,
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { brand: { contains: query, mode: "insensitive" } },
          { creator: { is: { name: { contains: query, mode: "insensitive" } } } },
        ],
      },
      include: productInclude,
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      take: limit,
    }),
    db.creator.findMany({
      where: {
        isPublished: true,
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { bio: { contains: query, mode: "insensitive" } },
        ],
      },
      include: creatorInclude,
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      take: limit,
    }),
    db.category.findMany({
      where: {
        isPublished: true,
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { description: { contains: query, mode: "insensitive" } },
        ],
      },
      include: {
        _count: {
          select: {
            products: true,
          },
        },
      },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      take: limit,
    }),
  ]);

  return {
    products: products.map(mapProductSummary),
    creators: creators.map(mapCreatorSummary),
    categories: categories.map(mapCategorySummary),
    pages: [],
  };
}
