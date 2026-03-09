'use client'

import { startTransition, useEffect, useState } from "react";
import { Loader2, RotateCcw } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { CatalogGrid } from "@/components/storefront/catalog-grid";
import { FilterChipBar } from "@/components/storefront/filter-chip-bar";
import type {
  CategorySummary,
  CreatorSummary,
  ProductCollectionDto,
  ProductListResponse,
  ProductSummary,
} from "@/lib/server/types";

type CatalogExplorerProps = {
  initialProducts: ProductListResponse;
  collections: ProductCollectionDto[];
  categories: CategorySummary[];
  creators: CreatorSummary[];
  activeFilters: {
    collection?: string;
    category?: string;
    creator?: string;
  };
};

function buildQuery(filters: Record<string, string | undefined>, cursor?: string) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(filters)) {
    if (value) {
      params.set(key, value);
    }
  }

  if (cursor) {
    params.set("cursor", cursor);
  }

  return params;
}

export function CatalogExplorer({
  initialProducts,
  collections,
  categories,
  creators,
  activeFilters,
}: CatalogExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [appendedItems, setAppendedItems] = useState<ProductSummary[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(initialProducts.nextCursor);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState<string | null>(null);
  const viewKey = [
    activeFilters.collection ?? "all",
    activeFilters.category ?? "all",
    activeFilters.creator ?? "all",
  ].join("::");
  const items = [...initialProducts.items, ...appendedItems];

  useEffect(() => {
    setAppendedItems([]);
    setNextCursor(initialProducts.nextCursor);
    setLoadMoreError(null);
  }, [initialProducts]);

  function updateFilter(key: "collection" | "category" | "creator", value?: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.delete("cursor");

    startTransition(() => {
      const query = params.toString();
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    });
  }

  function clearAllFilters() {
    startTransition(() => {
      router.push(pathname, { scroll: false });
    });
  }

  async function handleLoadMore() {
    if (!nextCursor || isLoadingMore) {
      return;
    }

    setIsLoadingMore(true);
    setLoadMoreError(null);

    try {
      const params = buildQuery(activeFilters, nextCursor);
      const response = await fetch(`/api/products?${params.toString()}`, {
        cache: "no-store",
      });
      const payload = (await response.json()) as ProductListResponse & { error?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to load more products.");
      }

      setAppendedItems((current) => [...current, ...payload.items]);
      setNextCursor(payload.nextCursor);
    } catch (error) {
      setLoadMoreError(error instanceof Error ? error.message : "Unable to load more products.");
    } finally {
      setIsLoadingMore(false);
    }
  }

  return (
    <div className="space-y-10">
      <div className="rounded-[32px] border border-black/10 bg-white/70 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.06)] md:p-8">
        <div className="flex flex-col gap-8">
          <FilterChipBar
            label="Collections"
            options={collections.map((collection) => ({
              label: collection.title,
              value: collection.slug,
            }))}
            activeValue={activeFilters.collection}
            onChange={(value) => updateFilter("collection", value)}
            allLabel="All collections"
          />
          <FilterChipBar
            label="Categories"
            options={categories.map((category) => ({
              label: category.name,
              value: category.slug,
            }))}
            activeValue={activeFilters.category}
            onChange={(value) => updateFilter("category", value)}
            allLabel="All categories"
          />
          <FilterChipBar
            label="Creators"
            options={creators.map((creator) => ({
              label: creator.name,
              value: creator.slug,
            }))}
            activeValue={activeFilters.creator}
            onChange={(value) => updateFilter("creator", value)}
            allLabel="All creators"
          />
          {(activeFilters.collection || activeFilters.category || activeFilters.creator) && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-4 py-2 text-sm font-semibold text-black/65 transition-colors hover:bg-black/[0.06]"
              >
                <RotateCcw size={16} />
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>

      <CatalogGrid
        products={items}
        emptyTitle="No products match the current filters."
        emptyDescription="Try opening the catalog view back up by clearing one or more filters."
        emptyAction={{ label: "Clear filters", href: "/shop" }}
        animateKey={viewKey}
      />

      <div className="flex flex-col items-center gap-3 pb-4">
        {loadMoreError ? (
          <p className="text-sm font-medium text-red-600">{loadMoreError}</p>
        ) : null}
        {nextCursor ? (
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={isLoadingMore}
            className="inline-flex min-w-[200px] items-center justify-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85 disabled:cursor-not-allowed disabled:bg-black/45"
          >
            {isLoadingMore ? <Loader2 size={16} className="animate-spin" /> : null}
            {isLoadingMore ? "Loading..." : "Load more"}
          </button>
        ) : items.length ? (
          <p className="text-sm font-medium text-black/45">You have reached the end of this view.</p>
        ) : null}
      </div>
    </div>
  );
}
