import { HttpError } from "@/lib/server/errors";
import { mapCategorySummary, mapCreatorSummary, mapProductDetail, mapProductSummary } from "@/lib/server/dto-mappers/catalog";
import { isDatabaseConfigured } from "@/lib/server/env";
import {
  getFallbackCategories,
  getFallbackCreatorBySlug,
  getFallbackCreators,
  getFallbackProductBySlug,
  queryFallbackProducts,
} from "@/lib/server/fallback-data";
import {
  findCategories,
  findCreatorBySlug,
  findCreators,
  findProductBySlug,
  findProducts,
} from "@/lib/server/repositories/catalog-repository";

type ProductFilter = {
  collection?: string;
  category?: string;
  creator?: string;
  limit: number;
  cursor?: string;
};

export async function getProducts(filter: ProductFilter) {
  if (!isDatabaseConfigured()) {
    return queryFallbackProducts(filter);
  }

  const records = await findProducts(filter);
  const hasNextPage = records.length > filter.limit;
  const items = hasNextPage ? records.slice(0, filter.limit) : records;

  return {
    items: items.map(mapProductSummary),
    nextCursor: hasNextPage ? items[items.length - 1]?.id ?? null : null,
  };
}

export async function getProductBySlug(slug: string) {
  if (!isDatabaseConfigured()) {
    const fallbackProduct = getFallbackProductBySlug(slug);
    if (!fallbackProduct) {
      throw new HttpError(404, "Product not found.");
    }
    return fallbackProduct;
  }

  const record = await findProductBySlug(slug);

  if (!record) {
    throw new HttpError(404, "Product not found.");
  }

  return mapProductDetail(record);
}

export async function getCategories() {
  if (!isDatabaseConfigured()) {
    return getFallbackCategories();
  }

  const records = await findCategories();
  return records.map(mapCategorySummary);
}

export async function getCreators() {
  if (!isDatabaseConfigured()) {
    return getFallbackCreators();
  }

  const records = await findCreators();
  return records.map(mapCreatorSummary);
}

export async function getCreatorBySlug(slug: string) {
  if (!isDatabaseConfigured()) {
    const fallbackCreator = getFallbackCreatorBySlug(slug);
    if (!fallbackCreator) {
      throw new HttpError(404, "Creator not found.");
    }
    return fallbackCreator;
  }

  const record = await findCreatorBySlug(slug);

  if (!record) {
    throw new HttpError(404, "Creator not found.");
  }

  return mapCreatorSummary(record);
}
