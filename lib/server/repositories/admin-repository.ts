import type { z } from "zod";

import { getDb } from "@/lib/server/db";
import { HttpError } from "@/lib/server/errors";
import type { AdminResource } from "@/lib/server/constants";
import { adminCreateSchemas, adminUpdateSchemas } from "@/lib/server/validators/admin";

type CreateInputMap = {
  [K in keyof typeof adminCreateSchemas]: z.infer<(typeof adminCreateSchemas)[K]>;
};

type UpdateInputMap = {
  [K in keyof typeof adminUpdateSchemas]: z.infer<(typeof adminUpdateSchemas)[K]>;
};

async function resolveCreatorId(creatorSlug: string) {
  const creator = await getDb().creator.findUnique({
    where: {
      slug: creatorSlug,
    },
  });

  if (!creator) {
    throw new HttpError(400, `Unknown creator slug: ${creatorSlug}`);
  }

  return creator.id;
}

async function resolveCategoryIds(categorySlugs: string[]) {
  if (!categorySlugs.length) {
    return [];
  }

  const categories = await getDb().category.findMany({
    where: {
      slug: {
        in: categorySlugs,
      },
    },
  });

  if (categories.length !== categorySlugs.length) {
    const found = new Set(categories.map((category) => category.slug));
    const missing = categorySlugs.filter((slug) => !found.has(slug));
    throw new HttpError(400, `Unknown category slugs: ${missing.join(", ")}`);
  }

  return categories.map((category) => category.id);
}

async function resolveProductIds(productSlugs: string[]) {
  if (!productSlugs.length) {
    return [];
  }

  const products = await getDb().product.findMany({
    where: {
      slug: {
        in: productSlugs,
      },
    },
  });

  if (products.length !== productSlugs.length) {
    const found = new Set(products.map((product) => product.slug));
    const missing = productSlugs.filter((slug) => !found.has(slug));
    throw new HttpError(400, `Unknown product slugs: ${missing.join(", ")}`);
  }

  return products.map((product) => ({
    id: product.id,
    slug: product.slug,
  }));
}

export async function listAdminResources(resource: AdminResource) {
  switch (resource) {
    case "products":
      return getDb().product.findMany({
        include: {
          creator: true,
          categories: {
            include: {
              category: true,
            },
          },
        },
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      });
    case "categories":
      return getDb().category.findMany({
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      });
    case "creators":
      return getDb().creator.findMany({
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      });
    case "collections":
      return getDb().productCollection.findMany({
        include: {
          items: {
            include: {
              product: true,
            },
            orderBy: {
              sortOrder: "asc",
            },
          },
        },
        orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
      });
    case "hero-slides":
      return getDb().heroSlide.findMany({
        orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
      });
    case "testimonials":
      return getDb().testimonial.findMany({
        orderBy: [{ sortOrder: "asc" }, { author: "asc" }],
      });
    case "faqs":
      return getDb().faq.findMany({
        orderBy: [{ sortOrder: "asc" }, { question: "asc" }],
      });
  }
}

export async function getAdminResource(resource: AdminResource, id: string) {
  switch (resource) {
    case "products":
      return getDb().product.findUnique({
        where: {
          id,
        },
        include: {
          creator: true,
          categories: {
            include: {
              category: true,
            },
          },
        },
      });
    case "categories":
      return getDb().category.findUnique({ where: { id } });
    case "creators":
      return getDb().creator.findUnique({ where: { id } });
    case "collections":
      return getDb().productCollection.findUnique({
        where: {
          id,
        },
        include: {
          items: {
            include: {
              product: true,
            },
            orderBy: {
              sortOrder: "asc",
            },
          },
        },
      });
    case "hero-slides":
      return getDb().heroSlide.findUnique({ where: { id } });
    case "testimonials":
      return getDb().testimonial.findUnique({ where: { id } });
    case "faqs":
      return getDb().faq.findUnique({ where: { id } });
  }
}

export async function createAdminResource(resource: AdminResource, input: CreateInputMap[AdminResource]) {
  switch (resource) {
    case "products": {
      const productInput = input as CreateInputMap["products"];
      const creatorId = await resolveCreatorId(productInput.creatorSlug);
      const categoryIds = await resolveCategoryIds(productInput.categorySlugs);

      return getDb().product.create({
        data: {
          slug: productInput.slug,
          name: productInput.name,
          brand: productInput.brand,
          creatorId,
          priceAmount: productInput.priceAmount,
          currency: productInput.currency,
          status: productInput.status,
          badge: productInput.badge ?? null,
          imagePath: productInput.imagePath,
          logoText: productInput.logoText ?? null,
          logoImagePath: productInput.logoImagePath ?? null,
          accentColors: productInput.accentColors,
          sortOrder: productInput.sortOrder,
          isPublished: productInput.isPublished,
          categories: {
            create: categoryIds.map((categoryId) => ({
              categoryId,
            })),
          },
        },
        include: {
          creator: true,
          categories: {
            include: {
              category: true,
            },
          },
        },
      });
    }
    case "categories":
      return getDb().category.create({
        data: input as CreateInputMap["categories"],
      });
    case "creators":
      return getDb().creator.create({
        data: input as CreateInputMap["creators"],
      });
    case "collections": {
      const collectionInput = input as CreateInputMap["collections"];
      const products = await resolveProductIds(collectionInput.items.map((item) => item.productSlug));

      return getDb().productCollection.create({
        data: {
          slug: collectionInput.slug,
          kind: collectionInput.kind,
          title: collectionInput.title,
          description: collectionInput.description ?? null,
          sortOrder: collectionInput.sortOrder,
          isPublished: collectionInput.isPublished,
          items: {
            create: collectionInput.items.map((item) => ({
              productId: products.find((product) => product.slug === item.productSlug)?.id ?? "",
              sortOrder: item.sortOrder,
            })),
          },
        },
        include: {
          items: {
            include: {
              product: true,
            },
            orderBy: {
              sortOrder: "asc",
            },
          },
        },
      });
    }
    case "hero-slides":
      return getDb().heroSlide.create({
        data: input as CreateInputMap["hero-slides"],
      });
    case "testimonials":
      return getDb().testimonial.create({
        data: input as CreateInputMap["testimonials"],
      });
    case "faqs":
      return getDb().faq.create({
        data: input as CreateInputMap["faqs"],
      });
  }
}

export async function updateAdminResource(resource: AdminResource, id: string, input: UpdateInputMap[AdminResource]) {
  switch (resource) {
    case "products": {
      const data = { ...(input as UpdateInputMap["products"]) };
      const categorySlugs = data.categorySlugs;
      const creatorSlug = data.creatorSlug;
      delete data.categorySlugs;
      delete data.creatorSlug;

      const categoryIds = categorySlugs ? await resolveCategoryIds(categorySlugs) : null;
      const creatorId = creatorSlug ? await resolveCreatorId(creatorSlug) : undefined;

      return getDb().product.update({
        where: {
          id,
        },
        data: {
          ...data,
          ...(creatorId ? { creatorId } : {}),
          ...(categoryIds
            ? {
                categories: {
                  deleteMany: {},
                  create: categoryIds.map((categoryId) => ({
                    categoryId,
                  })),
                },
              }
            : {}),
        },
        include: {
          creator: true,
          categories: {
            include: {
              category: true,
            },
          },
        },
      });
    }
    case "categories":
      return getDb().category.update({
        where: {
          id,
        },
        data: input as UpdateInputMap["categories"],
      });
    case "creators":
      return getDb().creator.update({
        where: {
          id,
        },
        data: input as UpdateInputMap["creators"],
      });
    case "collections": {
      const data = { ...(input as UpdateInputMap["collections"]) };
      const items = data.items;
      delete data.items;

      const products = items ? await resolveProductIds(items.map((item) => item.productSlug)) : null;
      const collectionData = {
        slug: data.slug,
        kind: data.kind,
        title: data.title,
        description: data.description,
        sortOrder: data.sortOrder,
        isPublished: data.isPublished,
      };

      return getDb().productCollection.update({
        where: {
          id,
        },
        data: {
          ...collectionData,
          ...(items && products
            ? {
                items: {
                  deleteMany: {},
                  create: items.map((item) => ({
                    productId: products.find((product) => product.slug === item.productSlug)?.id ?? "",
                    sortOrder: item.sortOrder,
                  })),
                },
              }
            : {}),
        },
        include: {
          items: {
            include: {
              product: true,
            },
            orderBy: {
              sortOrder: "asc",
            },
          },
        },
      });
    }
    case "hero-slides":
      return getDb().heroSlide.update({
        where: {
          id,
        },
        data: input as UpdateInputMap["hero-slides"],
      });
    case "testimonials":
      return getDb().testimonial.update({
        where: {
          id,
        },
        data: input as UpdateInputMap["testimonials"],
      });
    case "faqs":
      return getDb().faq.update({
        where: {
          id,
        },
        data: input as UpdateInputMap["faqs"],
      });
  }
}

export async function deleteAdminResource(resource: AdminResource, id: string) {
  switch (resource) {
    case "products":
      return getDb().product.delete({
        where: {
          id,
        },
      });
    case "categories":
      return getDb().category.delete({
        where: {
          id,
        },
      });
    case "creators":
      return getDb().creator.delete({
        where: {
          id,
        },
      });
    case "collections":
      return getDb().productCollection.delete({
        where: {
          id,
        },
      });
    case "hero-slides":
      return getDb().heroSlide.delete({
        where: {
          id,
        },
      });
    case "testimonials":
      return getDb().testimonial.delete({
        where: {
          id,
        },
      });
    case "faqs":
      return getDb().faq.delete({
        where: {
          id,
        },
      });
  }
}
