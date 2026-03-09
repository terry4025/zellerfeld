import { HttpError } from "@/lib/server/errors";
import { mapCategorySummary, mapCreatorSummary, mapProductDetail, mapProductSummary } from "@/lib/server/dto-mappers/catalog";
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
  const records = await findProducts(filter);
  const hasNextPage = records.length > filter.limit;
  const items = hasNextPage ? records.slice(0, filter.limit) : records;

  return {
    items: items.map(mapProductSummary),
    nextCursor: hasNextPage ? items[items.length - 1]?.id ?? null : null,
  };
}

export async function getProductBySlug(slug: string) {
  const record = await findProductBySlug(slug);

  if (!record) {
    throw new HttpError(404, "Product not found.");
  }

  return mapProductDetail(record);
}

export async function getCategories() {
  const records = await findCategories();
  return records.map(mapCategorySummary);
}

export async function getCreators() {
  const records = await findCreators();
  return records.map(mapCreatorSummary);
}

export async function getCreatorBySlug(slug: string) {
  const record = await findCreatorBySlug(slug);

  if (!record) {
    throw new HttpError(404, "Creator not found.");
  }

  return mapCreatorSummary(record);
}
