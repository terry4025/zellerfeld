import { isDatabaseConfigured } from "@/lib/server/env";
import {
  getFallbackCategories,
  getFallbackCreators,
  queryFallbackProducts,
} from "@/lib/server/fallback-data";
import { queryCatalogSearch } from "@/lib/server/repositories/search-repository";
import { getHomePageData } from "@/lib/server/services/home-service";
import type { CatalogSearchResponse, SearchPageResult } from "@/lib/server/types";

function includesQuery(value: string | null | undefined, query: string) {
  return value?.toLowerCase().includes(query) ?? false;
}

function buildPageResults(
  query: string,
  limit: number,
  collections: Awaited<ReturnType<typeof getHomePageData>>["collections"],
): SearchPageResult[] {
  const normalizedQuery = query.trim().toLowerCase();
  const staticPages: SearchPageResult[] = [
    {
      id: "catalog",
      title: "Catalog",
      description: "Open the full product catalog page.",
      href: "/shop",
    },
    {
      id: "categories",
      title: "Categories",
      description: "Open the category directory page.",
      href: "/categories",
    },
    {
      id: "creators",
      title: "Creators",
      description: "Open the creators directory page.",
      href: "/creators",
    },
  ];

  const collectionPages = collections.map((collection) => ({
    id: `collection-${collection.id}`,
    title: `${collection.title} catalog`,
    description: "Open this catalog page directly.",
    href: `/shop?collection=${collection.slug}`,
  }));

  return [...staticPages, ...collectionPages]
    .filter(
      (page) =>
        includesQuery(page.title, normalizedQuery) ||
        includesQuery(page.description, normalizedQuery),
    )
    .slice(0, limit);
}

function getFallbackSearch(
  query: string,
  limit: number,
  collections: Awaited<ReturnType<typeof getHomePageData>>["collections"],
): CatalogSearchResponse {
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
  const pages = buildPageResults(query, limit, collections);

  return {
    query,
    products,
    creators,
    categories,
    pages,
    total: products.length + creators.length + categories.length + pages.length,
  };
}

export async function searchCatalog(query: string, limit: number) {
  const homeData = await getHomePageData();

  if (!isDatabaseConfigured()) {
    return getFallbackSearch(query, limit, homeData.collections);
  }

  const results = await queryCatalogSearch(query, limit);
  const pages = buildPageResults(query, limit, homeData.collections);

  return {
    query,
    ...results,
    pages,
    total: results.products.length + results.creators.length + results.categories.length + pages.length,
  } satisfies CatalogSearchResponse;
}
