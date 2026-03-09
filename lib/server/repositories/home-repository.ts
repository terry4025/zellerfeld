import { Prisma } from "@prisma/client";

import { getDb } from "@/lib/server/db";

const collectionProductInclude = Prisma.validator<Prisma.ProductInclude>()({
  creator: true,
  categories: {
    include: {
      category: true,
    },
  },
});

const collectionInclude = Prisma.validator<Prisma.ProductCollectionInclude>()({
  items: {
    orderBy: {
      sortOrder: "asc",
    },
    include: {
      product: {
        include: collectionProductInclude,
      },
    },
  },
});

export async function findHomeRecords() {
  const db = getDb();

  const [heroSlides, collections, categories, featuredCreators, testimonials, faqs] = await db.$transaction([
    db.heroSlide.findMany({
      where: {
        isPublished: true,
      },
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    }),
    db.productCollection.findMany({
      where: {
        isPublished: true,
      },
      include: collectionInclude,
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    }),
    db.category.findMany({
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
    }),
    db.creator.findMany({
      where: {
        isPublished: true,
        isFeatured: true,
      },
      include: {
        products: {
          where: {
            isPublished: true,
          },
          include: collectionProductInclude,
          orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
          take: 5,
        },
      },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    db.testimonial.findMany({
      where: {
        isPublished: true,
      },
      orderBy: [{ sortOrder: "asc" }, { author: "asc" }],
    }),
    db.faq.findMany({
      where: {
        isPublished: true,
      },
      orderBy: [{ sortOrder: "asc" }, { question: "asc" }],
    }),
  ]);

  return {
    heroSlides,
    collections,
    categories,
    featuredCreators,
    testimonials,
    faqs,
  };
}
