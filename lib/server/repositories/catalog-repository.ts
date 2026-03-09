import { Prisma } from "@prisma/client";

import { getDb } from "@/lib/server/db";

export const productInclude = Prisma.validator<Prisma.ProductInclude>()({
  creator: true,
  categories: {
    include: {
      category: true,
    },
  },
});

export type ProductRecord = Prisma.ProductGetPayload<{
  include: typeof productInclude;
}>;

export type CategoryRecord = Prisma.CategoryGetPayload<{
  include: {
    _count: {
      select: {
        products: true;
      };
    };
  };
}>;

export type CreatorRecord = Prisma.CreatorGetPayload<{
  include: {
    products: {
      include: typeof productInclude;
    };
  };
}>;

type ProductFilter = {
  collection?: string;
  category?: string;
  creator?: string;
  limit: number;
  cursor?: string;
};

function toCollectionKindFilter(value: string) {
  const normalized = value.trim().toUpperCase();

  if (normalized === "TOP_10" || normalized === "FEATURED_NEW_RELEASES" || normalized === "CLASSIC_STYLES") {
    return normalized;
  }

  return undefined;
}

export async function findProducts(filter: ProductFilter) {
  const db = getDb();
  const collectionKind = filter.collection ? toCollectionKindFilter(filter.collection) : undefined;

  return db.product.findMany({
    where: {
      isPublished: true,
      ...(filter.category
        ? {
            categories: {
              some: {
                category: {
                  is: {
                    slug: filter.category,
                  },
                },
              },
            },
          }
        : {}),
      ...(filter.creator
        ? {
            creator: {
              is: {
                slug: filter.creator,
              },
            },
          }
        : {}),
      ...(filter.collection
        ? {
            collectionItems: {
              some: {
                collection: {
                  is: collectionKind
                    ? {
                        kind: collectionKind,
                      }
                    : {
                        slug: filter.collection,
                      },
                },
              },
            },
          }
        : {}),
    },
    include: productInclude,
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    take: filter.limit + 1,
    ...(filter.cursor
      ? {
          skip: 1,
          cursor: {
            id: filter.cursor,
          },
        }
      : {}),
  });
}

export async function findProductBySlug(slug: string) {
  return getDb().product.findFirst({
    where: {
      slug,
      isPublished: true,
    },
    include: productInclude,
  });
}

export async function findCategories() {
  return getDb().category.findMany({
    where: {
      isPublished: true,
    },
    include: {
      _count: {
        select: {
          products: true,
        },
      },
    },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function findCreators() {
  return getDb().creator.findMany({
    where: {
      isPublished: true,
    },
    include: {
      products: {
        where: {
          isPublished: true,
        },
        include: productInclude,
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
        take: 5,
      },
    },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function findCreatorBySlug(slug: string) {
  return getDb().creator.findFirst({
    where: {
      slug,
      isPublished: true,
    },
    include: {
      products: {
        where: {
          isPublished: true,
        },
        include: productInclude,
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      },
    },
  });
}
