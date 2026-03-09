import { isDatabaseConfigured } from "@/lib/server/env";
import {
  getFallbackCategories,
  getFallbackCreators,
  queryFallbackProducts,
} from "@/lib/server/fallback-data";
import { queryCatalogSearch } from "@/lib/server/repositories/search-repository";
import type { CatalogSearchResponse } from "@/lib/server/types";

function includesQuery(value: string | null | undefined, query: string) {
  return value?.toLowerCase().includes(query) ?? false;
}

function getFallbackSearch(query: string, limit: number): CatalogSearchResponse {
  const normalizedQuery = query.trim().toLowerCase();
  const products = queryFallbackProducts({ limit: 200 }).items
    .filter(
      (product) =>
        includesQuery(product.name, normalizedQuery) ||
        includesQuery(product.brand, normalizedQuery) ||
        includesQuery(product.creatorName, normalizedQuery),
    )
    .slice(0, limit);
  const creators = getFallbackCreators()
    .filter(
      (creator) =>
        includesQuery(creator.name, normalizedQuery) ||
        includesQuery(creator.bio, normalizedQuery),
    )
    .slice(0, limit);
  const categories = getFallbackCategories()
    .filter(
      (category) =>
        includesQuery(category.name, normalizedQuery) ||
        includesQuery(category.description, normalizedQuery),
    )
    .slice(0, limit);

  return {
    query,
    products,
    creators,
    categories,
    total: products.length + creators.length + categories.length,
  };
}

export async function searchCatalog(query: string, limit: number) {
  if (!isDatabaseConfigured()) {
    return getFallbackSearch(query, limit);
  }

  const results = await queryCatalogSearch(query, limit);

  return {
    query,
    ...results,
    total: results.products.length + results.creators.length + results.categories.length,
  } satisfies CatalogSearchResponse;
}
